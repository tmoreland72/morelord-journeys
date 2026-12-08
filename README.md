# Morelord Journeys

Morelord Journeys is a Foundry Virtual Tabletop v14 module for running exploration as a structured, stateful workflow.

It manages route planning, travel-day decisions, progress, supplies, discoveries, and expedition history while leaving consequential choices with the players.

## Features

- Nine-phase travel-day workflow with weather, pace, encounters, discovery, navigation, forced march, foraging, camp, and sleep resolution
- Exact one-third-day route progress with pace, delay, navigation, discovery, and forced-march adjustments
- D&D 5e expedition roles and player-side Survival, Perception, encounter, and foraging roll requests
- Expedition-pooled food and `Water (Pint)`, plus traveler-owned tents, bedrolls, and blankets
- Persistent camp watch order, private watch rolls, 2024 rest timing, and explicit consequences
- Optional Morelord Encounters, Morelord Craftworks, and Morelord Downtime integrations
- Expedition log with phase names and recorded results

## Shared Locations

Journeys reads places from Morelord Core's shared Locations. Create and edit those places with **Morelord Core → Manage Shared Locations**. Names, settlement types, facilities, and Scene links are explained under **Shared Locations** in the [Morelord Core GM guide](https://morelordgaming.com/docs/morelord-core). The [Journeys GM manual](docs/gm-manual.md#shared-locations) carries the same explanation.

The shared Location linked to the open Scene is Core's current Location.

**Start Journey** leaves the expedition without a shared Location. Each new travel day copies whatever place the expedition currently stores. With none stored, or when that place is no longer in Core, Journeys reports the day as **On the Road**. On the Road is a stand-in for the travel day. It has no settlement facilities, and Core's Location list is unchanged.

The Journeys window has no list of shared Locations. **Origin** and **Destination** name the route. Another Morelord module can store a shared Location on the active expedition through Journeys' travel context. Only a GM can make that change. The place is saved on the expedition and on the current travel day, and Journeys records the change for modules that are listening. Facilities recorded only for the journey stay on the expedition. The Location in Core keeps the facilities saved there.

Personal activity time is stored with the same context. It defaults to 2 hours.

Completing a travel day looks up the stored place and sends a completed-day notice. The notice includes that place, the day's personal activity hours, and whether the party has arrived. The party arrives when the completed day uses up the remaining travel. **Adjust Remaining Travel** set to zero also marks the expedition arrived and records the route destination in the expedition log. In both cases, Core's current Location stays the shared Location linked to the open Scene.

Morelord Downtime listens for the completed-day notice. One active GM advances Downtime activities that count elapsed days, and that same day is advanced only once. Downtime Sessions keep the Locations chosen for those Sessions. Journeys runs the same way when Downtime is absent.

While an expedition is active, other Morelord modules can read its current place, personal activity hours, and journey-only facilities from Journeys.

## Installation

Install using the manifest URL:

```text
https://raw.githubusercontent.com/tmoreland72/morelord-journeys/main/module.json
```

## Platform

- Foundry Virtual Tabletop v14 only
- Morelord Core 0.10.0 or later
- D&D 5e adapter first, with a system-neutral journey engine

## Development

```shell
npm test
```

### GitHub Actions release

Dispatch the **Release** workflow from the `main` branch. Inputs are `bump` (`patch`, `minor`, or `major`), an optional `version` override, and `publish_only`. Troy adds `RELEASE_PUBLISH_TOKEN` and `FOUNDRY_RELEASE_TOKEN` under Settings > Secrets and variables > Actions before the first run. The workflow does not run in-Foundry tests. See [RELEASING.md](RELEASING.md).

### Release documentation check

Production releases require the `docs` directory in the archive. Before releasing, update the manuals and set `docs/README.md` frontmatter to the target version; the shared release script rejects a missing or mismatched documentation landing page. Review all manuals as part of each code change, including behavior and compatibility requirements.

Journey creation uses origin and destination as its identity, with no separate journey or route name to enter. All creation sections are collapsible and remember their state. Journey Distance is followed by compact Expedition Party cards, Route Ratings, Expedition Roles, and a Supply Manifest grouped by character and shared inventory.


Daytime encounters use the configured die (default d6) once per traveler per Danger check/day. Players trigger their requests; only GMs see dice and outcomes. Ones add encounters and maximum rolls cancel them across the party, with a minimum of zero. Route Traffic is removed. Daily Route Ratings can be changed before each travel day, carry forward, and are recorded in that day’s log. Active journey pages and Journey Settings use Core’s described, remembered collapsible sections. Traveler selection uses Core’s player-owned-or-party character eligibility.


Danger selects the encounter die: 0 → d20, 1 → d12, 2 → d10, 3 → d8, 4 → d6, 5 → d4. Each traveler rolls once during the day, including at Danger 0. Each 1 triggers an encounter. Maximums cancel encounters across the pool, except on d4 and d6. The count cannot be negative. Stopped travel skips daytime checks. There is no configurable encounter die.

Use the same Danger die at night. By default, roll four dice, one for each two-hour watch. **Journeys Settings → Encounter Dice → Night encounter frequency** can instead select eight hourly checks. Roll the whole night as a pool before playing it out: a 1 triggers an encounter, or a 1 or 2 with a visible campfire. Maximums cancel the latest triggered periods first, except on d4 and d6. Surviving encounters retain their hour range and watch. Each affected watch gets one Perception check; Send Perception / GM Roll supports offline or disconnected owners. The GM chooses combat or non-combat and records each encounter’s actual rest interruptions. Weather, tents, and stopped travel do not modify these dice. The old d100 Peaceful Rest result is no longer generated; saved historical outcomes and existing rest benefits remain supported.

**Go Back** restores the previous recorded step and Journey-applied character/supply changes. It retains 24 checkpoints, preserves unrelated edits, and requires pending requests to be resolved first. See the GM manual for undo limits. During Foraging & Supplies, Continue applies supplies and advances; pending shortage saves still require resolution.

Journey Settings uses Core’s separate, opaque page footer so Save Changes stays visible while settings scroll.


Settings use Morelord Core’s shared headers, sections, content cards, settings rows, and footer. Descriptions remain beside checkboxes at narrow widths.

The journey subtitle contains progress; daily ratings precede supplies, weather is side by side, and pace choices show hourly/daily mileage. Encounter callouts explain combat/non-combat resolution and safely closing/reopening the window. Peaceful Rest applies Heroic Inspiration directly; other benefit choices remain manual. Lost-navigation day credit includes both positive and negative travel modifiers and never grants credit for a delay canceled by Press On. See the updated GM manuals for details.

## Journey dashboard and rest

The **Morelord Journeys** button on the **Morelord Tools** scene control and the expedition dashboard are GM-only. Players follow public progress updates and use their characters’ chat roll controls.

Disabled or skipped journey steps produce no completion chat card and are omitted from the displayed step sequence and recent activity. Completion cards count only included steps for that day, including pace-based skips. Internal skip records retain the defaults needed to advance the journey. On the next journey save, completion cards identified with this journey are removed if their step is now disabled/skipped, and remaining cards are renumbered. Historical cards without a journey identifier are retained because they cannot safely be distinguished from another journey's cards.

Regression: run `runSkippedStepCardTests()` from `scripts/testing/skipped-step-cards.mjs` through Core's shared runner as GM in Dev1. It creates disposable chat cards, verifies seven disabled steps create none, checks numbering and stale-card removal, and deletes its fixtures. Release verification and results are recorded in `release-notes/RELEASE-NOTES-0.4.0.md`.

The header shows the current or upcoming travel day, beginning at Day 1. Above Ready for the Road, Journey Progress displays Days Traveled, Days Remaining, Original Duration, and Current Duration in four Core cards. Current Duration is traveled plus remaining time.

Before starting a new day, the GM can expand **Adjust Remaining Travel**, enter whole days and thirds, and select **Apply Adjustment**. This changes remaining time and current duration, preserves original duration and earned progress, and records the old and new values in the Expedition Log. Zero remaining time marks arrival. Adjustments are unavailable while a travel day is underway.

Long Rest results now use 2024 timing and clear explanatory bullets. See [the GM manual](docs/gm-manual.md#sleep--shelter) for interruptions, Trance, extra rest, and the separate optional deprivation rules.

## Optional usage and error reports

When a compatible Morelord Core is active, its explicit reporting choices can share fixed feature events and sanitized error code locations without connecting a Morelord account. Reporting is disabled in Developer Mode. No campaign content or account credentials are sent; a random world ID measures repeat use. See [Core reporting documentation](../morelord-core/TELEMETRY.md) for this module's event coverage and limitations. Existing Core versions continue to work without this optional reporting API. Website ingestion must be deployed before releasing these changes.

## Release dependency

This release requires Morelord Core 0.3.15 or newer for the shared UI and service updates. Optional integrations remain optional.


Foraging pending rows show status only; resolve checks on the grouped chat card rather than Resend/Fail/Succeed controls. Each chat request has one **Roll** button. It opens the D&D 5e skill or saving throw dialog, so effects, flags, dialog choices, and the system's modifier keys apply. Journeys reads the total from that roll. A clicked chat row immediately shows centered **Completed** text without buttons, and other characters can roll while earlier dice animate. Rejected or cancelled submissions restore their controls. Outcomes still wait for dice animations; pending evaluated dice are saved and recovered after reload without rerolling. Night encounters are direct GM rolls from Roll Night Encounter; only the resulting watch checks use player requests.

Journey Progress separates elapsed time from route distance: Days Completed counts finished travel days, Estimated Days Remaining assumes normal pace, and Estimated Total Duration adds those two figures. Route covered is shown separately in normal-pace travel-day equivalents. Before Day 7, six days are complete; with 1⅔ days of travel remaining, the total estimate is 7⅔ days. The original route estimate remains unchanged.

This release requires Morelord Core 0.3.15 or newer for shared roll requests, outcome scheduling, and consistent UI.

### Sending Long Rest buttons

After all Sleep & Shelter rolls resolve, the GM can select **Send Long Rest Buttons**. The shared chat card includes only travelers who qualified. Players click **Long Rest** to apply native D&D 5e recovery; the GM can also act for them, including offline players. Re-sending reuses the card and preserves completed actions. Use the buttons before advancing to another travel day. Journeys has already handled Exhaustion, so these rests do not reduce it again or advance world time. Native rest recovery is not reversed by Journeys Go Back.

The packaged cumulative changelog is root `CHANGELOG.md` (newest release first). Per-version notes live in `release-notes/` and are excluded from the release archive. Foundry links to the GitHub Releases page through the manifest `changelog` URL. Use the module-local `/tmp/` directory for working files; it is ignored by Git and excluded from release packages.

## Saved Journeys

GMs can use **Save Journey** to keep named planner setups, then **Choose Saved Journey** to reuse them for a new expedition. The manager offers **Select Journey**, **Save Journey** (rename), and **Delete**. Saved setups include the route, duration, ratings, steps, party, roles, and individual rest hours; inventory quantities and expedition progress are read fresh. See the [GM manual](docs/gm-manual.md#saved-journeys).

## Skip Step

Version 0.6.3 adds **Skip Step** to the GM's footer during an active travel-day step. It applies only to the current occurrence, leaves future days enabled, and records **Skipped by GM** in the expedition log and a step-skipped chat card.

Choose **Skip Step**, then **Yes** to advance, or **No** to keep the current step. The shared confirmation explains that pending requests are cancelled and results already applied remain. Skipping does not perform missing rolls, grant rewards or rest, spend supplies, or apply a new delay or bonus. Skipping Pace assumes Normal pace; skipping Navigation assumes normal route progress without a bonus. Already applied costs or effects are not reversed. Use **Go Back** for the existing checkpoint/undo workflow.

Disabled steps are still passed over normally. Skip Step is absent while planning, between travel days, after arrival, and at Day Complete; it does not complete the day or end the expedition. No new setting is required. Reload every connected GM client after updating so the authority GM has the new action available.

## Camp, rest, and numeric controls

Morelord Core 0.10.0 or later supplies these controls. **Encounter Interruption** uses a compact **Duration (hours)** number component, with minus/plus actions, whole hours from 0 to 8, and a default of 1. Direct typing remains disabled. At 0, the encounter does not interrupt the rest; at 8, the increment action is disabled. Disabled bounds explain why.

Each night encounter has an **Optional combat encounter** callout with **Open Morelord Encounters**, matching the Camp Downtime callout. Its button retains that encounter's watch and Perception context. It is optional: the GM still chooses combat or non-combat.

In **Sleep & Shelter**, the GM sees a **Long Rest Recovery** callout containing **Send Long Rest Buttons** once all travelers have rest results, no sleep rolls remain pending, and at least one traveler qualifies for a Long Rest. Sending creates the same eligible character chat requests; it does not itself apply recovery or reduce Exhaustion again.

**Days** under **Route Length**, **Days** under **Time Delay**, and **Days remaining** use Core number components. Route Length accepts integers from 0 to 100 and initially uses 4 unless saved planner defaults apply. Time Delay starts at 0 and has no fixed upper bound. Days remaining starts at the journey's current remaining whole days and has a minimum of 0. **Thirds** and **Additional thirds** remain dropdowns. Route Length must still have positive total days/thirds; **Apply Adjustment** at zero remaining distance still marks arrival.

Confirmation **Yes** actions, including **End Journey**, use Core's orange primary style. Destructive confirmations still default to **No** and closing cancels.


### Encounter die controls (next update after 0.6.3)

The Camp **Night encounter die** remembers the last world choice. Before first use it defaults to the Danger die. Day Encounters has **Encounter die override**, initially **Use Danger die (dN)**, which resets on the next step. Both selectors offer d4, d6, d8, d10, d12, d20, and d100. Saved requests/results retain their chosen die. Shared Core form, field-group, and cluster components provide the controls without local control styling.

Dev1 regression: run `verifyEncounterDice` from `scripts/testing/encounter-dice.mjs` through Core `runInGameTests`. It restores settings, deletes its fixture actor/messages, and verifies remembered night selection, native night/day rolls, offline GM fallback, frozen requests, and daytime reset. Evidence: `test/in-game-reports/2026-12-03-encounter-dice.json`; dark/light 1000px/560px captures use the same date and `night-die` or `day-die-override` prefix.


The next update names the planner action **Start Journey** and uses Core number controls for all four editable whole-day fields: Route Length, Days remaining, Encounter Time Delay, and Discovery Time Cost. Discovery keeps its zero minimum and disables all number controls after a failed check. Local Dev1 audit evidence is in `test/in-game-reports/2026-12-03-days-audit.json`; the owning repeatable check is `verifyCampCallouts` in `scripts/testing/camp-callouts.mjs`. Website guide changes are prepared locally; publication is deferred until GitHub Actions are explicitly approved.
