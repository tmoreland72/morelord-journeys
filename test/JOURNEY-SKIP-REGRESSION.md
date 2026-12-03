# Skip Step regression

In Dev1 as GM, reload all GM clients and run:

```js
if (game.world.id !== 'dev1') throw Error('Dev1 required');
const {runJourneySkipTests} = await import('/modules/morelord-journeys/scripts/testing/journey-skip.mjs');
await runJourneySkipTests();
```

The shared Core runner temporarily replaces the active journey with a disposable journey, routes its GM authority locally, then restores the original active journey and undo settings and removes only fixture progress cards. It exercises the actual Skip Step button, Core confirmation cancellation/acceptance, serialized authority handler, stale/double-click rejection, pending-request cancellation, expedition log, responsive dark/light controls, and normal next-day steps. It performs no rolls, rest, rewards, or supply mutations. Do not run during another user's active journey action. A separate multi-GM/player session is outside this check.

Offline engine tests skip each phase and verify neutral Pace/Navigation behavior and unchanged future-day policy. The existing Go Back regression remains available separately.

December 3, 2026: all five shared-runner checks passed in Dev1 on Foundry 14.371 / D&D5e 6.1.2. Evidence: `in-game-reports/2026-12-03-journey-skip.json` and four themed viewport captures. Journeys' 163 automated tests passed.
