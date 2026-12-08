import { startLongRestRequests } from "./services/long-rest-service.mjs";
import { JourneyForagingApplication as JourneyApplication } from "./apps/journey-foraging-app.mjs";
import { registerNightEncounterRequests } from "./apps/journey-final-app.mjs";
import { registerJourneySettings } from "./core/journey-settings.mjs";
import { MorelordCoreAccessService } from "./core/morelord-core-access-service.mjs";
import { MODULE_ID } from "./domain/constants.mjs";
import * as engine from "./domain/engine.mjs";
import { createJourney, validateJourney } from "./domain/journey.mjs";
import { createRoute, validateRoute } from "./domain/route.mjs";
import { clearActiveJourney, getActiveJourney, registerSettings, saveActiveJourney } from "./foundry/settings-repository.mjs";
import { campPerceptionRollService } from "./services/camp-perception-roll-service.mjs";
import { foragingRollService } from "./services/foraging-roll-service.mjs";
import { forcedMarchRollService } from "./services/forced-march-roll-service.mjs";
import { peacefulRestService } from "./services/peaceful-rest-service.mjs";
import { roleRollService } from "./services/role-roll-service.mjs";
import { supplyConsequenceService } from "./services/supply-consequence-service.mjs";
import { supplySyncService } from "./services/supply-sync-service.mjs";
import { sleepRollService } from "./services/sleep-roll-service.mjs";
import { SupplyManifestService } from "./services/supply-manifest-service.mjs";
import { dayEncounterService } from "./services/day-encounter-service.mjs";
import { startJourneyUndo } from "./services/journey-undo-service.mjs";
import { getJourneyTravelContext, updateJourneyTravelContext } from "./domain/travel-context.mjs";
import { registerJourneysSceneTool } from "./foundry/journeys-scene-tool.mjs";

Hooks.once("init", () => { registerSettings(); registerJourneySettings(); });
registerJourneysSceneTool();
Hooks.once("ready", async () => {
  globalThis.MorelordCore?.telemetry?.windows(MODULE_ID, { "morelord-journeys-dashboard": "dashboard.opened" });
  startJourneyUndo();
  registerNightEncounterRequests();
  roleRollService.start();
  campPerceptionRollService.start();
  foragingRollService.start();
  forcedMarchRollService.start();
  peacefulRestService.start();
  sleepRollService.start();
  startLongRestRequests();
  dayEncounterService.start();
  supplyConsequenceService.start();
  supplySyncService.start();
  const coreAccess = new MorelordCoreAccessService();
  const supplyManifest = new SupplyManifestService();
  await coreAccess.refresh({ quiet: true });
  let journeyApp = null;
  const open = async () => {
    if (!game.user.isGM) throw new Error("Only the GM can open Journeys.");
    const journey = await getActiveJourney();
    if (journey?.travelers?.length) {
      journey.supplies = await supplyManifest.build({
        travelerUuids: journey.travelers.map(traveler => traveler.actorUuid),
        partyActorUuid: journey.partyActorUuid
      });
      await saveActiveJourney(journey);
    }
    if (journeyApp?.rendered) {
      await journeyApp.render({ force: true });
      journeyApp.bringToFront();
      return journeyApp;
    }
    journeyApp = new JourneyApplication();
    return journeyApp.render({ force: true });
  };
  const travel = Object.freeze({
    getContext: async () => {
      const journey = await getActiveJourney();
      const locations = game.modules.get("morelord-core")?.api?.locations
        ?? globalThis.MorelordCore?.locations;
      return journey
        ? getJourneyTravelContext(journey, { locationResolver: id => locations?.get?.(id) ?? null })
        : null;
    },
    updateContext: async ({ locationId = null, activityHours = 2, temporaryCapabilities = [] } = {}) => {
      if (!game.user.isGM) throw new Error("Only a GM may update Journey travel context.");
      const existing = await getActiveJourney();
      if (!existing) throw new Error("No active Journey exists.");
      const journey = updateJourneyTravelContext(existing, { locationId, activityHours, temporaryCapabilities });
      await saveActiveJourney(journey);
      Hooks.callAll("morelordJourneys.contextChanged", await travel.getContext());
      return travel.getContext();
    }
  });
  const api = Object.freeze({ partyOverview: async ({actors, actorUuid, user}) => {
    const journey = await getActiveJourney();
    const allowed = new Set(actors.flatMap(actor => [actor.id, actor.uuid]));
    if (!journey || (!user.isGM || actorUuid) && !(journey.travelers ?? []).some(traveler => allowed.has(traveler.actorUuid ?? traveler.uuid ?? traveler.actorId))) return {};
    const history = (journey.log ?? []).filter(entry => ['journeyReady', 'dayCompleted', 'journeyArrived'].includes(entry.type)).map(entry => ({id: `${journey.id}:${entry.id}`, at: entry.timestamp, name: journey.name, detail: entry.type === 'journeyReady' ? 'Journey prepared' : entry.type === 'journeyArrived' ? 'Journey arrived' : `Travel day ${entry.dayNumber} completed`, openLabel: 'Open Journey', open: user.isGM ? open : undefined, disabledReason: 'Only a GM can open Journeys.'}));
    return {history, activities: [{name: journey.name, detail: `Journey · ${journey.status} · Day ${journey.dayNumber}`, openLabel: 'Open Journey', open: user.isGM ? open : undefined, disabledReason: 'Only a GM can open Journeys.'}]};
  }, open, createJourney, createRoute, validateJourney, validateRoute, engine: Object.freeze({ ...engine }), repository: Object.freeze({ clearActiveJourney, getActiveJourney, saveActiveJourney }), travel, applications: Object.freeze({ JourneyApplication }), coreAccess, roleRolls: roleRollService, campPerceptionRolls: campPerceptionRollService, foragingRolls: foragingRollService, forcedMarchRolls: forcedMarchRollService, supplyConsequences: supplyConsequenceService, getAccess: () => coreAccess.snapshot(), refreshEntitlements: options => coreAccess.refresh(options) });
  game.modules.get(MODULE_ID).api = api;
  globalThis.MorelordJourneys = api;
  console.info(`${MODULE_ID} | Ready for Foundry v14 · ${coreAccess.snapshot().tier}`);
});
