import { JOURNEY_STATUS, PACE_STEPS, TRAVEL_PHASES } from "./constants.mjs";
import { validateJourney } from "./journey.mjs";
import { JourneyValidationError } from "./validation.mjs";
import { validateRoute } from "./route.mjs";

const clone = journey => structuredClone(validateJourney(journey));

function appendLog(journey, type, data = {}) {
  journey.log.push({
    id: globalThis.crypto.randomUUID(),
    type,
    dayNumber: journey.dayNumber,
    phase: journey.phase,
    timestamp: Date.now(),
    data: structuredClone(data)
  });
}

export function readyJourney(source) {
  const journey = clone(source);
  if (journey.status !== JOURNEY_STATUS.PLANNING) {
    throw new JourneyValidationError("Only a planning journey can be made ready");
  }
  journey.status = JOURNEY_STATUS.READY;
  appendLog(journey, "journeyReady");
  return journey;
}

export function beginTravelDay(source, routeRatings = null) {
  const journey = clone(source);
  if (![JOURNEY_STATUS.READY, JOURNEY_STATUS.ACTIVE].includes(journey.status)) {
    throw new JourneyValidationError("Journey cannot begin a travel day in its current status");
  }
  if (journey.currentDay !== null) throw new JourneyValidationError("Complete the current travel day first");
  if (routeRatings) {
    for (const key of ["danger", "discoveryDC", "resourcesDC", "navigationDC"]) {
      const value = routeRatings[key];
      if (!Number.isInteger(value) || value < 0 || value > (key === "danger" ? 5 : 50)) {
        throw new JourneyValidationError(`Invalid daily route rating: ${key}`);
      }
      journey.routeSnapshot[key] = value;
    }
    validateRoute(journey.routeSnapshot);
  }

  journey.status = JOURNEY_STATUS.ACTIVE;
  journey.dayNumber += 1;
  journey.phase = TRAVEL_PHASES[0];
  journey.currentDay = {
    number: journey.dayNumber,
    routeRatings: Object.fromEntries(["danger", "discoveryDC", "resourcesDC", "navigationDC"].map(key => [key, journey.routeSnapshot[key]])),
    pace: null,
    baseProgressSteps: null,
    progressModifiers: [],
    appliedProgressSteps: 0,
    locationId: journey.currentLocationId ?? null,
    activityHours: Math.max(0, Math.min(24, Number(journey.activityHoursPerDay ?? 2))),
    temporaryCapabilities: structuredClone(journey.temporaryCapabilities ?? []),
    phases: {},
    campWatches: structuredClone(journey.campDefaults?.watches ?? []).map(watch => ({ ...watch, encounterRoll: null })),
    campSleepPlan: journey.campDefaults?.sleepPlan ? structuredClone(journey.campDefaults.sleepPlan) : null
  };
  for (const entry of journey.currentDay.campSleepPlan?.entries ?? []) {
    delete entry.sleepHours;
    delete entry.interruptionHours;
    delete entry.interruptionMinutes;
    delete entry.interruptionSources;
    delete entry.restAssessment;
    delete entry.extraRestHours;
    delete entry.eligibleToStart;
  }
  appendLog(journey, "dayStarted", { routeRatings: journey.currentDay.routeRatings });
  return journey;
}

export function adjustRemainingTravel(source, remainingSteps, { userId = null } = {}) {
  const journey = clone(source);
  if (journey.currentDay || ![JOURNEY_STATUS.READY, JOURNEY_STATUS.ACTIVE].includes(journey.status)) {
    throw new JourneyValidationError("Remaining travel can only be adjusted before starting a new day.");
  }
  if (!Number.isInteger(remainingSteps) || remainingSteps < 0) throw new JourneyValidationError("Remaining travel must be a non-negative number of thirds.");
  const previous = journey.remainingSteps;
  journey.remainingSteps = remainingSteps;
  journey.routeAdjustmentSteps = journey.progressSteps + remainingSteps - journey.routeSnapshot.lengthSteps;
  appendLog(journey, "remainingTravelAdjusted", { previous, remainingSteps, userId });
  if (remainingSteps === 0) {
    journey.status = JOURNEY_STATUS.ARRIVED;
    appendLog(journey, "journeyArrived");
  }
  return journey;
}

export function recordPhase(source, phase, result = {}) {
  const journey = clone(source);
  if (journey.status !== JOURNEY_STATUS.ACTIVE || journey.phase !== phase) {
    throw new JourneyValidationError(`Expected phase ${journey.phase ?? "none"}, received ${phase}`);
  }
  if (phase === "pace") {
    if (!(result.pace in PACE_STEPS)) throw new JourneyValidationError(`Unknown pace: ${result.pace}`);
    journey.currentDay.pace = result.pace;
    journey.currentDay.baseProgressSteps = PACE_STEPS[result.pace];
  }
  journey.currentDay.phases[phase] = structuredClone(result);
  appendLog(journey, "phaseRecorded", { phase, result });
  journey.phase = TRAVEL_PHASES[TRAVEL_PHASES.indexOf(phase) + 1] ?? null;
  return journey;
}

export function addProgressModifier(source, { id, label, steps }) {
  const journey = clone(source);
  if (journey.status !== JOURNEY_STATUS.ACTIVE || !journey.currentDay) {
    throw new JourneyValidationError("Progress modifiers require an active travel day");
  }
  if (!Number.isInteger(steps)) throw new JourneyValidationError("Modifier steps must be an integer");
  journey.currentDay.progressModifiers.push({ id, label, steps });
  appendLog(journey, "progressModifierAdded", { id, label, steps });
  return journey;
}

export function completeTravelDay(source) {
  const journey = clone(source);
  if (journey.phase !== "dayComplete" || !journey.currentDay) {
    throw new JourneyValidationError("All travel-day phases must be resolved before completion");
  }
  const day = journey.currentDay;
  const planned = day.baseProgressSteps + day.progressModifiers.reduce((sum, item) => sum + item.steps, 0);
  const outcome = day.phases.navigation?.outcome ?? "success";
  const modifiers = day.progressModifiers.reduce((sum, item) => sum + item.steps, 0);
  const navigated = outcome === "lost" ? Math.max(0, modifiers) : outcome === "reversed" ? -3 : outcome === "shortcut" ? planned + 1 : planned;
  const applied = Math.min(journey.remainingSteps, navigated);

  day.appliedProgressSteps = applied;
  journey.remainingSteps = Math.max(0, journey.remainingSteps - applied);
  journey.progressSteps = Math.max(0, journey.routeSnapshot.lengthSteps + (journey.routeAdjustmentSteps ?? 0) - journey.remainingSteps);
  journey.campDefaults = {
    watches: structuredClone(day.campWatches ?? journey.campDefaults?.watches ?? []),
    sleepPlan: day.campSleepPlan ? structuredClone(day.campSleepPlan) : journey.campDefaults?.sleepPlan ?? null
  };
  appendLog(journey, "dayCompleted", { planned, outcome, applied, total: journey.progressSteps });
  journey.currentDay = null;
  journey.phase = null;
  if (journey.remainingSteps <= 0) {
    journey.status = JOURNEY_STATUS.ARRIVED;
    appendLog(journey, "journeyArrived");
  }
  return journey;
}

/** Skip only this day's current step; no rolls, rewards, rest, or costs are applied. */
export function skipCurrentPhase(source, {userId = null} = {}) {
  const phase = source.phase;
  if (!TRAVEL_PHASES.includes(phase) || phase === 'dayComplete') throw new JourneyValidationError('There is no travel step to skip.');
  const result = {skipped: true, reason: 'gm', userId};
  if (phase === 'pace') result.pace = 'normal';
  if (phase === 'navigation') result.outcome = 'success';
  const journey = recordPhase(source, phase, result);
  for (const key of Object.keys(journey.currentDay)) {
    if (key.startsWith('pending')) journey.currentDay[key] = Array.isArray(journey.currentDay[key]) ? [] : null;
  }
  return journey;
}
