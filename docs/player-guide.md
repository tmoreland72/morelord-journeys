---
title: Player Guide
description: Respond to journey checks, manage travel supplies, and resolve camp watches as a player.
slug: morelord-journeys/player-guide
product: morelord-journeys
audience: player
version: 0.6.3
foundry: 14
order: 20
---

# Morelord Journeys: Player Guide

The **Morelord Journeys** button on **Token Controls**, and the expedition dashboard, are GM-only. Players follow public progress updates and respond to their characters’ chat roll requests; they cannot create, edit, advance, or clear journeys.

Morelord Journeys gives players direct responsibility for the checks their characters make during travel. When the GM requests checks, a persistent public chat card lists the participating characters together. Each player can use the controls for their assigned character; the GM can roll for any character, including after a player disconnects.

## Before departure

Keep travel supplies on your character or in the shared party Group inventory.

- Food and water carried by travelers and the Group actor are pooled for the expedition.
- Water is tracked as `Water (Pint)` quantity; a Medium traveler needs four pints when no source is found.
- Waterskins and flasks are containers and do not count as water by themselves.
- Tents, bedrolls, and blankets are used during Sleep & Shelter, but only by the traveler who personally owns them.

You may place `Water (Pint)` inside a waterskin. Journeys counts the contained water item and consumes its quantity when needed.

## Player roll requests

Keep the Foundry world open during the expedition. One grouped request card identifies the characters, purpose, and each applicable DC. Day encounter, foraging, Press On, sleep deprivation, and watch checks use this grouped layout. Single-character navigation and discovery checks use the same controls.

Select **Roll** on your character’s row. That opens the D&D 5e roll configuration dialog for the skill check or saving throw. The dialog includes advantage and disadvantage from the character’s effects and flags, and its Advantage, Normal, and Disadvantage buttons choose the roll. The system’s modifier keys apply while **Roll** is used. By default, Shift rolls normally, Alt rolls with advantage, and Control rolls with disadvantage. Journey situations start the dialog at advantage or disadvantage when the travel rules require it: foraging pace, extreme weather on Navigation, a watch spent on something other than Take a Watch, and a stopped pace on a sleep deprivation save. Advantage and disadvantage cancel. Day encounter dice use the same single **Roll** button and roll the Danger die directly. Your controls immediately become centered **Completed** text, and other characters can roll while your dice animate. If a request is rejected or the dialog is cancelled, your controls return for retry. Journeys reads the total from the D&D 5e roll and applies it after the dice finish. A reload recovers saved dice without rerolling. Resending a pending request reuses its card. Request cards are public; encounter outcomes remain GM-only.

## Discovery checks

The Observer rolls Perception to notice discoveries and opportunities along the route. The GM decides whether the party pursues a lead after seeing the result.

## Foraging checks

Every traveler may receive a Survival request during Foraging. Success reduces the supplies needed from inventory. The GM resolves allocation and shortages after all travelers respond.

## Navigation checks

The Navigator rolls Survival against the route's Navigation DC. The result is recorded in the Expedition Log so the party can see what happened during the day.

## Encounter rolls

Each participating character receives one daytime encounter die selected by Danger (0–5: d20, d12, d10, d8, d6, d4). Only the GM sees the dice and encounter count. A 1 triggers an encounter; maximums cancel encounters except on d4 and d6.

## Camp watches

The GM uses Roll Night Encounter directly in Journeys; no player request is created for the night encounter dice. Journeys rolls once per watch, or once per hour if the GM enables hourly night checks. After cancellation, each affected watch receives a Perception request with the surviving encounter times. One Perception result covers that watch.

Roll Perception to determine whether your character notices a surprise encounter or finds a boon. The total returns to the GM and appears beside that watch.

Your selected camp action may affect how alert the character is:

- **Take a Watch** keeps full attention on the surroundings.
- **Craft**, **Cook**, **Prepare**, and most tasks divide attention and impose disadvantage.
- **Slumber** means the character is asleep and automatically fails Perception checks.

Craft, Cook, and Prepare require a campfire. A character who is not assigned to Take a Watch receives the same rest treatment as Slumber.

Select **Roll** on the watch card. The D&D 5e Perception dialog opens for you. Take a Watch starts as a normal roll. Craft, Cook, Prepare, and most other tasks start that dialog at disadvantage. Effects, flags, and the dialog buttons still apply, and advantage cancels disadvantage.

When Morelord Downtime is active, the GM can select **Open Downtime** on the Camp stage. That opens the Downtime dashboard so the GM can track a couple of hours of downtime while the party sets up camp. Players do not see this button.

## Crafting during camp

If Craft is selected, the GM will tell the assigned player to open Morelord Craftworks and perform a Craft action. Journeys records the camp assignment, while Craftworks resolves the crafting activity.

## Sleep and shelter

Journeys uses 2024 Long Rest timing without a sleep check. A normal rest needs eight hours, including at least six hours asleep and at most two hours of light activity such as standing watch. Trance uses four hours of meditation; the GM can override the character's required hours.

The GM confirms eligibility at the start (at least 1 HP and sixteen hours since the previous Long Rest ended). Camp assignments determine when each traveler sleeps, watches, or works. Enter the encounter's duration, number of rest-breaking interruptions, and time within its watch. Initiative, damage, a leveled spell, or an hour of physical exertion interrupt an unfinished rest. Each interruption adds one recovery hour; time spent interrupted does not count as rest. A **Duration (hours)** of 0 does not interrupt the rest: it adds no recovery hour and no lost time, and rest results say the long rest was not interrupted. Add extra sleep or meditation after Watch 4 when needed. Unknown event timing defaults to the beginning of its watch.

A later event cannot cancel a completed rest. For example, an elf standing Watch 1 and meditating through Watches 2 and 3 finishes before a Watch 4 encounter. Rest Results explain sleep received, interruptions, missing rest time, and Exhaustion in bullet points. Saved results from earlier rules remain labeled historical results and are not recalculated.

Shelter equipment is recorded for camp planning and does not change rest timing. The existing supply rule still prevents Exhaustion recovery when food or water is missing. The optional Xanathar-style deprivation save remains separate: a missed rest starts at DC 10 and increases by 5 on consecutive missed rests. Enable **Do not add Exhaustion for lack of sleep** to disable that save and its Exhaustion. Offline or disconnected players' pending saves can be resolved by the GM.

Journeys applies its recorded Exhaustion change and Heroic Inspiration selections. Apply HP, spell-slot, and other native Long Rest recovery through the character sheet, avoiding a second Exhaustion reduction. Other Peaceful Rest choices remain manual; the world clock is not advanced.

## If a request does not appear

1. Confirm you are logged in and active.
2. Confirm your user owns the assigned character.
3. Ask the GM to resend or reroll the relevant step.
4. Reload the Foundry world if the module was just installed or updated.

## Automatic checks and personal activity time

When the effective DC is zero, Journeys resolves the check without opening a player roll dialog. Rest uses 2024 timing without a sleep check. Ordinary foraging rewards and food or water consequences continue to apply.

The GM may provide personal activity hours and Location capabilities for the travel day. If Downtime is enabled, eligible Projects can use that travel context; ask the GM which activities are available. During Camp, **Open Downtime** lets the GM open Downtime and track a couple of hours while the party sets up camp. Character portraits help distinguish assignments when you control more than one traveler.

Completed travel days can advance Downtime activities that count elapsed days. Ask the GM which activities are available.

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


## Encounter die selection (next update)

In development after 0.6.3, the GM can override the daytime Danger die before sending requests. Your request uses that selected die; Resend keeps it unchanged and results remain GM-only. The GM can also choose a night encounter die that is remembered for subsequent nights. Player controls and the number of checks remain unchanged.


## Party Overview

The development build contributes the active Journey to Core's [Party Overview](https://morelordgaming.com/docs/morelord-core#party-overview). Players see a Journey only when one of their permitted characters is a traveler. **Open Journey** remains GM-only. The overview adds no location or arrival workflows. This integration is not yet included in a published release.
