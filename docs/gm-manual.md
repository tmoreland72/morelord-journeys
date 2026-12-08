---
title: Game Master Manual
description: Install, configure, and run complete expeditions with Morelord Journeys.
slug: morelord-journeys/gm-manual
product: morelord-journeys
audience: game-master
version: 0.6.3
foundry: 14
order: 10
---

# Morelord Journeys: Game Master Manual

The **Morelord Journeys** button on **Token Controls**, and the expedition dashboard, are GM-only. Players follow public progress updates and respond to their characters’ chat roll requests; they cannot create, edit, advance, or clear journeys.

## Requirements

- Foundry Virtual Tabletop v14
- D&D 5e system 5.3 or later
- Morelord Core 0.9.7 or later
- GM permission in the world

Morelord Encounters is recommended for encounter construction. Morelord Craftworks is optional and adds Gather and Craft handoffs. Morelord Downtime is optional. When it is active, Camp shows **Open Downtime**.

## Installation

Install the module using this manifest URL:

`https://raw.githubusercontent.com/tmoreland72/morelord-journeys/main/module.json`

Enable **Morelord Core** and **Morelord Journeys** in the world. Reload the world after installing or updating so Foundry loads the current module JavaScript and socket services.

## Game Settings

A GM can open **Configure Settings → Morelord Journeys → Configure Journeys**. **Save Changes** saves the world settings and closes the window after every write succeeds. A failed save leaves the window open for retry. Closing without saving discards edits.

## Opening Journeys

Open **Token Controls** on the left scene-controls bar and select **Morelord Journeys**, the hiking-person button. If Journeys is not ready, that button warns "Morelord Journeys is still initializing." Opening Journeys refreshes the Supply Manifest from the current party and traveler inventories. The refresh button remains available when inventory changes while the window is already open.

## Planning a journey

**Save as Default**, **Save Journey**, and **Start Journey** stay visible in the bottom footer while the planner content scrolls.

Enter the origin and destination in **Journey Distance**, then choose the planned travel time. The journey is identified as Origin → Destination; separate journey and route names are not needed. The creation sections appear in this order: **Journey Distance**, **Expedition Party**, **Route Ratings**, **Expedition Roles**, and **Supply Manifest**. Every creation section includes a description and can be collapsed; its last state is remembered per user and world in the current browser.

### Route ratings

- **Length** is entered as whole days plus 0, ⅓, or ⅔.
- **Danger** selects the encounter die for day and night.
- **Discovery DC** is used by the Observer's Perception check.
- **Resources DC** is used by traveler foraging checks.
- **Navigation DC** is used by the Navigator's Survival check.

Select every traveler participating in the expedition. Assign an Observer and Navigator from the selected travelers. Role changes are remembered automatically and each role is only displayed during the phase where it is needed.

## Supply Manifest

The manifest reads the party Group inventory and each selected traveler's inventory. Each character and shared Group inventory has one compact card, with item names and quantities aligned in columns. Party selection cards retain traveler checkboxes and Long Rest hours without separate oversized rows.

Recognized supplies are:

- Rations and food items
- `Water (Pint)`, including `Water (1 Pint)` and items with the D&D identifier `water-pint`
- Tents
- Bedrolls
- Blankets

Waterskins, flasks, and barrels are containers, not water. Put `Water (Pint)` items inside a container and set their quantity to the number of available pints. Consuming water reduces that item quantity directly.

The Supply Manifest summarizes one Water for every four available pints; detailed allocation still uses individual pints. Empty containers contribute zero even when they retain a capacity flag. The manifest appears before beginning a day and again during Foraging, not during unrelated phases.

Food and water form one expedition pool across traveler and Group inventories. Sleeping supplies are not pooled: a traveler may only use tents, bedrolls, and blankets from that traveler's own inventory.

## Starting and completing a day

Before each day, edit **Daily Route Ratings**, located below **Ready for the Road**, to match today’s environment. Danger and the Discovery, Resources, and Navigation DCs carry forward as the next day’s defaults. Each day records its ratings in the expedition log. All journey sections have descriptions and remember their expanded or collapsed state.

Select **Begin Travel Day** to start the nine-phase cycle. Camp and Sleep & Shelter are separate phases. Journeys calculates movement in thirds. Pace supplies base movement; weather, discoveries, forced marching, and Navigation change the exact distance remaining.

The Expedition Log records phase names and results. Camp lists its watch assignments. Sleep & Shelter lists the rest-result count after rest is resolved. The step indicator uses an orange checked circle for every completed phase.

## Weather

Weather resolution is required while the Weather phase is enabled.

- Roll the extreme-weather check first; a 1 on `1d20` enables extreme weather.
- Then roll a compatible forecast. An extreme day cannot generate an ordinary clear forecast.
- The override can force an extreme forecast, but it does not replace the initial check.
- Disable the Weather phase in Journeys Settings when weather will be handled entirely outside Journeys.

Cold weather is carried into Camp automatically but can be changed there when local conditions differ.

## Pace

Choose Slow (⅔ day and foraging advantage), Normal (1 day), Fast (1⅓ days, foraging disadvantage, and -5 passive Perception), or Stopped (no movement and advantage on foraging and sleep).

## Encounters

Danger selects the encounter die: 0 → d20, 1 → d12, 2 → d10, 3 → d8, 4 → d6, 5 → d4. Each traveler rolls once during the day, including at Danger 0. Each 1 triggers an encounter. Maximums cancel encounters across the pool, except on d4 and d6. The count cannot be negative. Stopped travel skips daytime checks. There is no configurable encounter die.

Select **Request Encounters Roll**. Each active owning player receives a roll button for their character; the GM receives requests for absent players. Results are hidden from players and private roll cards are visible only to GMs. Wait for all requests to resolve before continuing; use Resend for an outstanding request. Route Traffic is no longer used.

When a complication occurs, **Open Morelord Encounters** appears as an orange action button. If Morelord Encounters is not installed, Journeys explains how to enable it.

## Discovery

The assigned Observer receives a Perception request in chat. **Roll** opens the D&D 5e skill dialog on that player's client. When the GM rolls for an offline or disconnected owner, the same dialog opens for the GM. Journeys records the total from that roll.

Discovery pursuit is inferred from its duration. Enter zero when the clue is ignored; otherwise enter any number of whole days plus zero, one, or two thirds. This supports extended ruins or dungeon expeditions rather than limiting discoveries to one day.

The GM can resolve a pending request automatically when no player is available. Pursuit normally costs ⅓ day, with GM-selectable whole days and additional thirds and an optional d100 lead prompt.

## Foraging

Each traveler makes a Survival check against the route's Resources DC. **Roll** on the group card opens the D&D 5e skill dialog for that traveler. Slow and Stopped pace start the dialog at advantage. Fast pace starts it at disadvantage. Effects and flags combine with that selection, and advantage cancels disadvantage.

A success finds one ration, which is that traveler's meal. A total of 20 or a natural 20 finds a second ration. Each extra ration covers one traveler who failed before any remainder is stored on the forager who found it. The **Foraging outcome** and the Expedition Log use the same sentence for that split. `Found 4 food: 3 to pool, 1 excess to foragers` means four rations were found, three supply travelers today, and one surplus ration was added to a forager's inventory. The pool clause appears when that amount is greater than zero. The excess clause appears when surplus food was stored. Food still required is the number of failed travelers not covered by extra food.

After all checks resolve:

1. Review the food and water required.
2. Choose food recipients if rations are scarce, or record manual supply exceptions when needed.
3. Click **Continue**. Journeys consumes the allocated supplies and advances without a separate confirmation; if hunger saves are required, resolve them before continuing.
4. Journeys immediately applies water consequences, updates hunger, and sends starvation Constitution saves when you continue. Days 1�4 without food request a daily Constitution save (default DC 10); failure adds one Exhaustion. Day 5 and each subsequent day without food automatically add one Exhaustion without a roll. Constitution does not alter this threshold. Send Save / GM Roll resends a pending request to the player or opens it for the GM when the player is offline, including after disconnecting.

**Optional Exploration Activities** appears only after every traveler's foraging check is resolved and no requests remain pending. Successful, failed, and automatically resolved checks all count. **Launch Morelord Craftworks** opens the optional gathering integration when available. Gathering crafting materials does not replace Journeys' food and water resolution.

## Navigation

The assigned Navigator receives a Survival request against the Navigation DC. **Roll** opens the D&D 5e skill dialog. Extreme weather starts that dialog at disadvantage. Success applies the day's movement. A natural 1 turns the party around and adds one day. A natural 20 finds a shortcut and removes ⅓ day. Any other result below the DC loses the day's progress. Journeys reads the total and the active d20 from the system roll.

## Press On

Pressing on adds ⅓ day. Every traveler receives a DC 12 Constitution saving throw request. **Roll** opens the D&D 5e saving throw dialog. Failure adds one Exhaustion.

## Camp

### Watch Order & Camp Actions

Assign a traveler and camp action to each watch. Assignments save automatically and carry into the following day.

**Open Downtime** appears above **Continue** when Morelord Downtime is active. It opens the Downtime dashboard so the GM can track a couple of hours of downtime while the party sets up camp. Selecting the button does not spend those hours or advance Downtime Projects. The button is omitted when Morelord Downtime is not active.

Available camp actions include:

- Take a Watch
- Craft
- Cook
- Prepare
- Slumber
- Task

Selecting Craft displays a GM reminder and an orange **Open Morelord Craftworks - Craft** button.

### Rolling night encounters

Choose **Night encounter die** in **Encounter die override**, above **Roll Night Encounter** (next update after 0.6.3). It remembers the last world selection; before the first selection it uses the current Danger die. By default, roll four dice, one for each two-hour watch. **Journeys Settings → Encounter Dice → Night encounter frequency** can instead select eight hourly checks. Roll the whole night as a pool before playing it out: a 1 triggers an encounter, or a 1 or 2 with a visible campfire. Maximums cancel the latest triggered periods first, except on d4 and d6. Surviving encounters retain their hour range and watch. Each affected watch automatically gets one Perception request as a chat card with a single **Roll** button. **Roll** opens the D&D 5e Perception dialog, including when the GM rolls for an offline or disconnected owner. Take a Watch starts as a normal roll. Any other camp action starts the dialog at disadvantage. Resolve and Continue waits for pending watch Perception checks. The GM chooses combat or non-combat and records each encounter’s actual rest interruptions. Weather, tents, and stopped travel do not modify these dice. The old d100 Peaceful Rest result is no longer generated; saved historical outcomes and existing rest benefits remain supported.

A fire remains required for Craft, Cook, and Prepare. Night encounters can be disabled independently from Sleep & Shelter using journey step choices.

### Sleep & Shelter

Journeys uses 2024 Long Rest timing without a sleep check. A normal rest needs eight hours, including at least six hours asleep and at most two hours of light activity such as standing watch. Trance uses four hours of meditation; the GM can override the character's required hours.

The GM confirms eligibility at the start (at least 1 HP and sixteen hours since the previous Long Rest ended). Camp assignments determine when each traveler sleeps, watches, or works. Enter the encounter's duration, number of rest-breaking interruptions, and time within its watch. Initiative, damage, a leveled spell, or an hour of physical exertion interrupt an unfinished rest. Each interruption adds one recovery hour; time spent interrupted does not count as rest. A **Duration (hours)** of 0 does not interrupt the rest: it adds no recovery hour and no lost time, and rest results say the long rest was not interrupted. Add extra sleep or meditation after Watch 4 when needed. Unknown event timing defaults to the beginning of its watch.

A later event cannot cancel a completed rest. For example, an elf standing Watch 1 and meditating through Watches 2 and 3 finishes before a Watch 4 encounter. Rest Results explain sleep received, interruptions, missing rest time, and Exhaustion in bullet points. Saved results from earlier rules remain labeled historical results and are not recalculated.

Shelter equipment is recorded for camp planning and does not change rest timing. The existing supply rule still prevents Exhaustion recovery when food or water is missing. The optional Xanathar-style deprivation save remains separate: a missed rest starts at DC 10 and increases by 5 on consecutive missed rests. Its chat card has one **Roll** button, which opens the D&D 5e Constitution saving throw dialog. Stopped pace starts that dialog at advantage. Enable **Do not add Exhaustion for lack of sleep** to disable that save and its Exhaustion. Offline or disconnected players' pending saves can be resolved by the GM.

Journeys applies its recorded Exhaustion change and Heroic Inspiration selections. After all Sleep & Shelter rolls resolve, select **Send Long Rest Buttons** to post Core chat actions for eligible travelers. Each player (or the GM) can apply native Long Rest recovery once, without reducing Exhaustion again. Re-sending retains completed actions. Use these buttons before the next travel day; native recovery is not reversed by Go Back. Other Peaceful Rest choices remain manual; the world clock is not advanced.

## Journey progress

Progress is shown in days and thirds. The daily calculation explains every added or removed third while the original route length remains visible. The journey completes when distance remaining reaches zero.

## Troubleshooting

### Journeys does not open

Reload the Foundry world after updating. Module JavaScript and socket listeners are loaded during world startup, so closing and reopening only the Journeys window does not load changed code.

### Supplies are stale

Reopen Journeys or select the Supply Manifest refresh button. Confirm each traveler still belongs to the expedition and the expected Group actor contains the shared inventory.

### Water shows zero

Confirm the actor owns an item named `Water (Pint)` or `Water (1 Pint)`. A waterskin alone contributes no water. Set the water item's quantity, place it inside the waterskin if desired, then reopen Journeys or refresh the manifest.

### A player request does not appear

Confirm the player is active and owns the assigned Actor. Reload both GM and player clients after updating the module so both clients register the same socket service version.

### An integration button is unavailable

Confirm the corresponding Morelord Gaming module is installed and active. **Open Downtime** appears on Camp only while Morelord Downtime is active. Reload the world after enabling modules so their public APIs are available.

## Shared Locations

Journeys reads places from Morelord Core's shared Locations. Create and edit those places with **Morelord Core → Manage Shared Locations**. Names, settlement types, facilities, and Scene links are explained under **Shared Locations** in the [Morelord Core GM guide](https://morelordgaming.com/docs/morelord-core).

The shared Location linked to the open Scene is Core's current Location.

**Start Journey** leaves the expedition without a shared Location. Each new travel day copies whatever place the expedition currently stores. With none stored, or when that place is no longer in Core, Journeys reports the day as **On the Road**. On the Road is a stand-in for the travel day. It has no settlement facilities, and Core's Location list is unchanged.

The Journeys window has no list of shared Locations. **Origin** and **Destination** name the route. Another Morelord module can store a shared Location on the active expedition through Journeys' travel context. Only a GM can make that change. The place is saved on the expedition and on the current travel day, and Journeys records the change for modules that are listening. Facilities recorded only for the journey stay on the expedition. The Location in Core keeps the facilities saved there.

Personal activity time is stored with the same context. It defaults to 2 hours.

Completing a travel day looks up the stored place and sends a completed-day notice. The notice includes that place, the day's personal activity hours, and whether the party has arrived. The party arrives when the completed day uses up the remaining travel. **Adjust Remaining Travel** set to zero also marks the expedition arrived and records the route destination in the expedition log. In both cases, Core's current Location stays the shared Location linked to the open Scene.

Morelord Downtime listens for the completed-day notice. One active GM advances Downtime activities that count elapsed days, and that same day is advanced only once. Downtime Sessions keep the Locations chosen for those Sessions. Journeys runs the same way when Downtime is absent.

While an expedition is active, other Morelord modules can read its current place, personal activity hours, and journey-only facilities from Journeys.

## Automatic checks

A check with an effective DC of zero succeeds automatically without a player roll dialog. Long Rest timing does not require a sleep check. Automatic success does not waive Long Rest requirements, create extra foraging rewards, or erase ordinary food and water consequences.

Character portraits identify travelers in assignments, checks, supplies, and results. Changing a travel phase returns its page to the top; ordinary updates retain the page position.

## Native recovery and the world calendar

Journeys records Long Rest sleep eligibility and applies its documented Exhaustion changes. The optional **Send Long Rest Buttons** action invokes native Long Rest recovery when the player or GM clicks their chat button, without a second Exhaustion reduction or advancing world time. D&D 5e v6 day/dawn/dusk recovery requires advancing the system calendar separately.

### Current journey display and progress

The header shows the current or upcoming travel day, beginning at Day 1. Above Ready for the Road, Journey Progress displays Days Traveled, Days Remaining, Original Duration, and Current Duration in four Core cards. Current Duration is traveled plus remaining time.

Before starting a new day, the GM can expand **Adjust Remaining Travel**, enter whole days and thirds, and select **Apply Adjustment**. This changes remaining time and current duration, preserves original duration and earned progress, and records the old and new values in the Expedition Log. Zero remaining time marks arrival. Adjustments are unavailable while a travel day is underway.

Daily Route Ratings precede supplies. Weather checks and forecasts use two columns. Pace options express this module’s travel scale in miles: Slow 2/hour and 16/day, Normal 3/hour and 24/day, Fast 4/hour and 32/day, Stopped 0.

A triggered encounter is highlighted as combat or non-combat; the GM may close Journeys while resolving it and return afterward. Dice-count arithmetic is in Outcome Details. The Night Encounter(s) callout appears immediately after Outcome Details. Phase help stays beside the section title.

Lost navigation removes base pace progress but balances delays against extra travel, with a minimum of zero travel credit. Thus a ⅓-day encounter delay plus ⅓-day Press On produces zero credit after a lost-navigation day. Previously completed historical logs are retained.


## Go Back

The GM’s **Go Back** button restores the previous recorded step to its entry state, including journey progress, rolls, delays, and Journey-applied inventory, hunger, Exhaustion, and automatic Inspiration changes. It also undoes changes already applied in the current step. Resolve pending player requests first. Repeat the step to recalculate; old chat messages remain historical and are not deleted. Manually applied effects and activities in other modules are outside this undo record.

Undo history starts when this version first opens or saves the journey; earlier actions cannot be reconstructed. It retains the latest 24 step checkpoints across reloads. If an affected value or a generated item has since changed elsewhere, Go Back stops before changing anything. Resolve the conflicting edit before retrying. If a document write fails during restoration, retry Go Back to finish; normal journey changes are blocked until restoration completes.

Each surviving rolled night encounter has its own **Encounter Interruption** outcome. Set only **Duration (hours)** with the decrease and increase buttons. It defaults to 1 hour when none has been saved, changes in whole hours, and stays from 0 through 8. Manual entry is disabled. **0** means that encounter did not interrupt the long rest: no recovery hour is added and no rest time is lost. Rest results, including the **Interrupted** detail, say the long rest was not interrupted. A duration of 1 hour or more still counts as one rest-breaking event per traveler: that time does not count as rest, and one recovery hour is added. A saved duration of 0 stays 0. Two surviving encounters with positive durations therefore produce two events. Cancelled encounters produce no interruption outcome.

The GM can use the **Reject encounter** trash icon beside each rolled encounter to remove it and its interruption outcome. Its rolled dice are retained for review. Watch Perception requests remain when another accepted encounter needs that watch; otherwise pending requests are retired.

## Saved Journeys

Configure the full planner setup, then click **Save Journey**, between **Save as Default** and **Start Journey**. A popup asks for **Journey Name**; choose **Save Journey** to store it or close the popup to cancel. Saving the same name updates that setup.

**Choose Saved Journey** appears immediately above **Journey Steps**, only when a saved setup exists. It opens a manager with the same list-and-editor layout as Location Manager. Select a journey on the left to review its route and duration and edit **Journey Name**. **Select Journey** is the first, primary button; it fills the planner and closes the manager. The **Save Journey** button with its disk icon saves the edited name, and **Delete** with its trash icon removes the selected preset. Both actions close the manager after succeeding; errors leave it open. There is no Saved Journeys section on the planner.

Choosing restores route, travel time, ratings, enabled steps, party, individual Long Rest hours, and roles. Saved journeys contain no inventory or supply quantities. Choosing a saved journey loads only its setup; creating a journey reads supplies from current actor inventories. Missing actors are omitted, and roles should be reviewed. Loading never starts travel or changes world defaults; click **Start Journey** to begin a fresh journey without old progress, rolls, or interruptions.

For a return trip, choose Neverwinter to Phandalin, exchange Origin and Destination, and save under Phandalin to Neverwinter. For camping, save the desired location and enabled Camp, Night Encounters, and Sleep & Shelter steps, disabling travel steps as appropriate. Existing positive route-length and role requirements apply. **Save as Default** remains independent of named journeys.


### End and clear confirmations

**End Journey** and the clear-journey action use Core's shared confirmation. **No** is selected by default. Choosing **No** or closing the dialog leaves the active expedition intact; **Yes** performs the requested action.

## Skip Step

Version 0.6.3 adds **Skip Step** to the GM's footer during an active travel-day step. It applies only to the current occurrence, leaves future days enabled, and records **Skipped by GM** in the expedition log and a step-skipped chat card.

Choose **Skip Step**, then **Yes** to advance, or **No** to keep the current step. The shared confirmation explains that pending requests are cancelled and results already applied remain. Skipping does not perform missing rolls, grant rewards or rest, spend supplies, or apply a new delay or bonus. Skipping Pace assumes Normal pace; skipping Navigation assumes normal route progress without a bonus. Already applied costs or effects are not reversed. Use **Go Back** for the existing checkpoint/undo workflow.

Disabled steps are still passed over normally. Skip Step is absent while planning, between travel days, after arrival, and at Day Complete; it does not complete the day or end the expedition. No new setting is required. Reload every connected GM client after updating so the authority GM has the new action available.

## Camp, rest, and numeric controls

Morelord Core 0.9.7 or later supplies these controls. **Encounter Interruption** uses a compact **Duration (hours)** number component, with minus/plus actions, whole hours from 0 to 8, and a default of 1. Direct typing remains disabled. At 0, the encounter does not interrupt the rest; at 8, the increment action is disabled. Disabled bounds explain why.

Each night encounter has an **Optional combat encounter** callout with **Open Morelord Encounters**, matching the Camp Downtime callout. Its button retains that encounter's watch and Perception context. It is optional: the GM still chooses combat or non-combat.

In **Sleep & Shelter**, the GM sees a **Long Rest Recovery** callout containing **Send Long Rest Buttons** once all travelers have rest results, no sleep rolls remain pending, and at least one traveler qualifies for a Long Rest. Sending creates the same eligible character chat requests; it does not itself apply recovery or reduce Exhaustion again.

**Days** under **Route Length**, **Days** under **Time Delay**, and **Days remaining** use Core number components. Route Length accepts integers from 0 to 100 and initially uses 4 unless saved planner defaults apply. Time Delay starts at 0 and has no fixed upper bound. Days remaining starts at the journey's current remaining whole days and has a minimum of 0. **Thirds** and **Additional thirds** remain dropdowns. Route Length must still have positive total days/thirds; **Apply Adjustment** at zero remaining distance still marks arrival.

Confirmation **Yes** actions, including **End Journey**, use Core's orange primary style. Destructive confirmations still default to **No** and closing cancels.


## Encounter die controls (next update)

These controls are in development after version 0.6.3.

In **Day Encounters**, the GM's **Encounter die override** section contains **Day encounter die**. It starts at **Use Danger die (dN)** for the current Danger score: 0 = d20, 1 = d12, 2 = d10, 3 = d8, 4 = d6, 5 = d4. Choose d4, d6, d8, d10, d12, d20, or d100 to override it before **Request Encounters Roll**. Each traveler still rolls once. The next encounter step starts on its own Danger die; daytime overrides are not remembered. The selected die is fixed in pending requests and reused by Resend and the GM fallback for offline players. Results remain GM-only.

In **Camp**, **Night encounter die** offers the same seven dice in **Encounter die override**, above **Roll Night Encounter**. Choosing a die saves it immediately as a GM-only world setting. The last selected or rolled die is the default on later nights, even if Danger changes or another journey starts. Until a die has been used, the current Danger die is the initial default. For example, selecting d12 retains d12 on the next night with Danger 5. This control appears only before the night has been rolled and only for the GM. Frequency still comes from **Night encounter frequency**: four two-hour checks or eight hourly checks.

Both workflows validate and resolve against the selected die. A 1 triggers an encounter; a visible campfire also triggers on 2 at night. Maximums cancel encounters on d8, d10, d12, d20, and d100; d4 and d6 do not cancel. Existing saved rolls and pending requests keep their original die and results.


## Planner and day controls (next update)

After version 0.6.3, the planner primary action is **Start Journey**. It starts a fresh journey using the current planner setup; the underlying action and saved setup keys are unchanged. Every editable whole-day value uses Core number controls: **Days** in **Route Length**, **Days remaining** in **Adjust Remaining Travel**, **Days** in encounter **Time Delay**, and **Days** in Discovery **Time Cost**. Discovery Time Cost defaults to 0, accepts whole numbers of 0 or more with no fixed maximum, and is disabled at 0 after a failed check because no time is charged. Use **Thirds** to add 0, one third, or two thirds of a day. Investigating successfully charges the entered days plus thirds; ignoring the lead can remain at 0.


## Party Overview

The development build contributes the active Journey to Core's [Party Overview](https://morelordgaming.com/docs/morelord-core#party-overview). Players see a Journey only when one of their permitted characters is a traveler. **Open Journey** remains GM-only. The overview adds no location or arrival workflows. This integration is not yet included in a published release.
