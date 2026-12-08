---
title: Morelord Journeys Documentation
description: Plan and run structured D&D 5e travel days with supplies, player checks, encounters, foraging, and camp.
slug: morelord-journeys
product: morelord-journeys
version: 0.6.3
foundry: 14
order: 0
---

# Morelord Journeys Documentation

Morelord Journeys turns overland travel into a shared expedition workflow. A Game Master defines the route and party, then resolves each travel day through Weather, Pace, Encounters, Discovery, Foraging, Navigation, Press On, and Camp. During Camp, **Open Downtime** appears when Morelord Downtime is active and opens the Downtime dashboard.

Journey distance uses exact thirds of a normal travel day. Routes can begin with fractional lengths, and pace, weather, discoveries, navigation, and forced marches add or remove thirds while the original plan remains visible.

## See Journeys in action

<p class="docs-video-intro">
	Take a guided tour of planning a route, resolving the travel day, and making camp.
</p>

<div class="docs-video">
	<iframe
		src="https://www.youtube-nocookie.com/embed/T4_9GPdveBw"
		title="Morelord Journeys demo"
		loading="lazy"
		allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
		allowfullscreen
	></iframe>
</div>

## Choose a guide

- [Game Master Manual](gm-manual.md) — installation, journey setup, every travel phase, supplies, camp, shared Locations, and troubleshooting.
- [Game Master Travel Rules Reference](gm-travel-rules-reference.md) — draft granular rules for the planned travel-mechanics update.
- [Player Guide](player-guide.md) — responding to roll requests, managing supplies, keeping watch, and understanding expedition results.

These guides describe Morelord Journeys 0.6.2 for Foundry Virtual Tabletop v14 and D&D 5e 5.3 or later.

Developer regression: in Dev1, import `plannerFooterCheck` from `scripts/testing/planner-footer.mjs` and pass it to Core's `runChecks([plannerFooterCheck])` or `runInGameTests({ checks: [plannerFooterCheck] })`. It renders the planner with harmless fixture actions, checks footer scrolling and click routing at 720px/400px, and verifies new and previously posted watch labels without changing world data.

Version 0.3.8 adds Long Rest chat actions after Sleep & Shelter, keeps planner actions visible, and corrects watch request labels. Requires Morelord Core 0.3.15 or later.

Version 0.6.2 uses the same food sentence on the **Foraging outcome** and in the Expedition Log, and lists Camp by its watches until rest is resolved. Version 0.6.0 rolls skill checks and Constitution saves through the D&D 5e roll configuration dialog, shows **Open Downtime** on Camp when Morelord Downtime is active, and requires Morelord Core 0.9.7 or later. Chat cards show one **Roll** button. Roll updates refresh the open Journeys window in place. Version 0.5.0 opens Journeys from the **Token Controls** scene control and requires Morelord Core 0.6.0 or later. The **Morelord Journeys** button remains GM-only. Version 0.4.1 lets a rolled night encounter use a **Duration (hours)** of 0. Zero hours does not interrupt the long rest. Version 0.4.0 adds named saved journey setups. GMs can save a planner setup, choose it for a fresh expedition, rename it, or delete it; current actor inventories supply the new journey. See **Saved Journeys** in the GM manual.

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


<div id="party-overview"></div>

## Party Overview

The development build contributes permitted records to Core's **Party Overview**, opened with **Morelord Party Activity** under Token Controls. **Character** and **Module** narrow the view; Open actions return to this module's existing workflows. No separate persistent log is created. See the [Core Party Overview guide](https://morelordgaming.com/docs/morelord-core#party-overview) for procurement, visibility, and history limits. This integration is not yet included in a published release.
