import test from 'node:test';
import assert from 'node:assert/strict';

test('Journeys registers encounter choices and foraging configuration together', async () => {
  globalThis.foundry = {applications: {api: {ApplicationV2: class {}, HandlebarsApplicationMixin: Base => Base}}};
  const definitions = new Map();
  globalThis.game = {settings: {register(module, key, config) {definitions.set(`${module}.${key}`, config);}, registerMenu() {}}};
  const {registerJourneySettings} = await import('../scripts/core/journey-settings.mjs');
  registerJourneySettings();
  assert.deepEqual(Object.keys(definitions.get('morelord-journeys.dayEncounterDie').choices), ['4','6','8','10','12','20','100']);
  assert.deepEqual(definitions.get('morelord-journeys.dcConfiguration').default.foraging, [5,10,15,20,25,30]);
});
