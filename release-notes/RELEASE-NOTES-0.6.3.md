# Morelord Journeys 0.6.3

## What Changed

### Improvements

- Allow the GM to skip the current travel step for this day only, cancel pending requests, and record the skip without applying additional effects.
- Restore settings registration so Game Master Foraging can load all configured terrain choices.
- Use compact Core number controls for encounter interruption duration and Days fields, keeping Thirds as dropdowns.
- Present night Open Morelord Encounters and Send Long Rest Buttons as shared action callouts.
- Preserve per-encounter context, duration bounds, and Long Rest eligibility.
- Remove obsolete interruption rules and retain stored setting identifiers.

## Verification

- Verified in Dev1 on Foundry 14.371 with D&D5e 6.1.2; supported Foundry bounds are preserved; Morelord Core 0.9.7 or later is required.
- Automated regression and shared design-system checks pass. Separate real-player multiplayer coverage remains outside this release verification.
