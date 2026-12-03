import { DAY_ENCOUNTER_DICE, dangerDie, encounterDie } from "../domain/encounter-rules.mjs";
import { NIGHT_ENCOUNTER_DIE_SETTING } from "../core/journey-settings.mjs";

export function nightEncounterDie(danger) {
  return encounterDie(danger, game.settings.get("morelord-journeys", NIGHT_ENCOUNTER_DIE_SETTING) || undefined);
}

export function createEncounterDieControl({ danger, night = false }) {
  const label = document.createElement("label");
  const caption = document.createElement("span");
  caption.textContent = night ? "Night encounter die" : "Day encounter die";
  const select = document.createElement("select");
  select.name = night ? "nightEncounterDie" : "dayEncounterDieOverride";
  if (!night) select.add(new Option(`Use Danger die (d${dangerDie(danger)})`, ""));
  for (const faces of DAY_ENCOUNTER_DICE) select.add(new Option(`d${faces}`, String(faces)));
  select.value = night ? String(nightEncounterDie(danger)) : "";
  if (night) select.addEventListener("change", async () => {
    try {
      await game.settings.set("morelord-journeys", NIGHT_ENCOUNTER_DIE_SETTING, encounterDie(danger, Number(select.value)));
    } catch (error) { ui.notifications.error(error.message); }
  });
  label.append(caption, select);
  if (night) return label;
  const group = document.createElement("fieldset");
  group.className = "ml-field-group";
  const legend = document.createElement("legend");
  legend.textContent = "Encounter die override";
  const controls = document.createElement("div");
  controls.className = "ml-cluster";
  controls.append(label);
  group.append(legend, controls);
  return group;
}
