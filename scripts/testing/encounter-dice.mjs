import { assert } from "../../../morelord-core/scripts/testing/in-game.js";
import { createJourney } from "../domain/journey.mjs";
import { createRoute } from "../domain/route.mjs";
import { beginTravelDay, readyJourney } from "../domain/engine.mjs";
import { getMorelordSocketChannel } from "../core/morelord-core-socket-service.mjs";

export async function verifyEncounterDice({ onRendered = async () => {} } = {}) {
  assert(game.world.id === "dev1" && game.user.isGM, "Dev1 GM required.");
  const ID = "morelord-journeys";
  const keys = ["activeJourney", "journeyUndo", "nightEncounterDie", "skipDiceAnimation"];
  const saved = Object.fromEntries(keys.map(key => [key, structuredClone(game.settings.get(ID, key))]));
  const original = globalThis.MorelordCore;
  const messages = new Set(game.messages.map(message => message.id));
  const id = "encounter-dice-" + foundry.utils.randomID();
  let actor, app;
  const capture = async (label, name) => {
    for (const theme of ["dark", "light"]) for (const width of [1000, 560]) {
      app.element.classList.remove("theme-dark", "theme-light");
      app.element.classList.add("themed", "theme-" + theme);
      app.element.style.colorScheme = theme;
      app.setPosition({ width });
      app.element.querySelector(`[name="${name}"]`).scrollIntoView({ block: "center" });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const select = app.element.querySelector(`[name="${name}"]`);
      assert(select.getBoundingClientRect().right <= app.element.getBoundingClientRect().right, "Die selector fits the window.");
      await onRendered(app, `${label}-${theme}-${width}`);
    }
  };
  const wait = async (condition, label) => {
    for (let i = 0; i < 400; i++) {
      if (condition()) return;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    throw new Error("Timed out: " + label);
  };
  try {
    actor = await Actor.create({ name: id, type: "character" });
    globalThis.MorelordCore = { ...original,
      users: { ...original.users, list: (...args) => [...original.users.list(...args)].sort((a, b) => Number(b.id === game.user.id) - Number(a.id === game.user.id)) },
      chatRequests: { ...original.chatRequests, create: async () => {} }
    };
    await game.settings.set(ID, "skipDiceAnimation", true);
    await game.settings.set(ID, "nightEncounterDie", 0);
    const makeJourney = danger => {
      const journey = beginTravelDay(readyJourney(createJourney({ id,
        route: createRoute({ id, origin: { name: "Test" }, destination: { name: "End" }, lengthSteps: 9, danger }),
        travelers: [{ actorUuid: actor.uuid, name: actor.name }], steps: { camp: true, nightEncounters: true }
      })));
      journey.currentDay.pace = "normal";
      return journey;
    };
    app = new MorelordJourneys.applications.JourneyApplication();
    let journey = makeJourney(5); journey.phase = "camp";
    await game.settings.set(ID, "activeJourney", journey); await app.render({ force: true });
    let select = app.element.querySelector('[name="nightEncounterDie"]');
    assert(select?.value === "4", "First night defaults to Danger die, not hard-coded d8.");
    const override = select.closest(".ml-field-group");
    assert(override?.querySelector("legend")?.textContent === "Encounter die override", "Night uses the same override fieldset as daytime.");
    assert(override.previousElementSibling?.textContent.includes("Results are visible only to the GM"), "Night explains private encounter checks.");
    assert(override.nextElementSibling?.querySelector('[data-action="rollNightEncounter"]'), "Night roll button is below the override section.");
    assert(getComputedStyle(override.nextElementSibling.querySelector('[data-action="rollNightEncounter"]')).flexGrow === "0", "Night action keeps its natural width like the daytime button.");
    assert(Math.abs(override.nextElementSibling.querySelector('[data-action="rollNightEncounter"]').getBoundingClientRect().left - override.getBoundingClientRect().left) < 2, "Night action aligns left below the section like daytime.");
    select.value = "12"; select.dispatchEvent(new Event("change", { bubbles: true }));
    await wait(() => game.settings.get(ID, "nightEncounterDie") === 12, "save last die");
    await app.render({ force: true });
    assert(app.element.querySelector('[name="nightEncounterDie"]').value === "12", "Night die survives rerender.");
    await capture("night-die", "nightEncounterDie");
    app.element.querySelector('[data-action="rollNightEncounter"]').click();
    await wait(() => game.settings.get(ID, "activeJourney")?.currentDay?.nightEncounterCheck, "native night roll");
    const night = game.settings.get(ID, "activeJourney").currentDay.nightEncounterCheck;
    assert(night.dieFaces === 12 && night.results.length === 4, "Night roll and saved calculation use selected d12.");
    journey = makeJourney(0); journey.phase = "camp";
    await game.settings.set(ID, "activeJourney", journey); await app.render({ force: true });
    assert(app.element.querySelector('[name="nightEncounterDie"]').value === "12", "New night with new Danger remembers d12.");
    journey.phase = "encounters";
    await game.settings.set(ID, "activeJourney", journey); await app.render({ force: true });
    select = app.element.querySelector('[name="dayEncounterDieOverride"]');
    assert(select?.value === "" && select.selectedOptions[0].textContent.includes("d20"), "Daytime starts on current Danger die.");
    select.value = "4";
    await capture("day-die-override", "dayEncounterDieOverride");
    app.element.querySelector('[data-action="rollEncounterChecks"]').click();
    await wait(() => game.settings.get(ID, "activeJourney")?.currentDay?.pendingDayEncounterRolls?.length, "day request");
    const request = game.settings.get(ID, "activeJourney").currentDay.pendingDayEncounterRolls[0];
    assert(request.dieFaces === 4 && request.checks === 1, "Request freezes selected d4 without changing checks.");
    const acknowledgement = await getMorelordSocketChannel().executeAsUser("dayEncounter.roll", { requestId: request.id }, game.user.id);
    assert(acknowledgement.accepted, "GM resolves offline fixture request.");
    assert(game.settings.get(ID, "activeJourney").currentDay.encounterCheck.dieFaces === 4, "Native daytime roll resolves selected die.");
    journey = makeJourney(1); journey.phase = "encounters";
    await game.settings.set(ID, "activeJourney", journey); await app.render({ force: true });
    select = app.element.querySelector('[name="dayEncounterDieOverride"]');
    assert(select.value === "" && select.selectedOptions[0].textContent.includes("d12"), "Next day resets override to new Danger die.");
  } finally {
    globalThis.MorelordCore = original;
    await app?.close();
    for (const [key, value] of Object.entries(saved)) await game.settings.set(ID, key, value);
    for (const message of [...game.messages]) if (!messages.has(message.id) &&
      (message.getFlag(ID, "journeyRoll")?.journeyId === id || message.flavor?.includes(id) || message.getFlag(ID, "journeyProgress")?.journeyId === id)) await message.delete();
    await actor?.delete();
  }
}
