import {activateJourneyNumberControl} from '../ui/number-controls.mjs';
import {
  DANGER_OPTIONS,
  DISCOVERY_OPTIONS,
  LENGTH_THIRD_OPTIONS,
  NAVIGATION_OPTIONS,
  RESOURCE_OPTIONS
} from "../domain/route-options.mjs";
import { routeOptionsWithDCs } from "../domain/route-options.mjs";
import { getDCConfiguration } from "../core/journey-settings.mjs";
import { JourneyContextHelpApplication as BaseJourneyApplication } from "./journey-context-help-app.mjs";

function replaceWithSelect(element, name, options) {
  const field = element.querySelector(`[name='${name}']`);
  if (!field || field.tagName === "SELECT" && field.dataset.routeOptions === "true") return;
  const current = Number(field.value);
  const select = document.createElement("select");
  select.name = name;
  select.dataset.routeOptions = "true";
  for (const choice of options) {
    const option = document.createElement("option");
    option.value = String(choice.value);
    option.textContent = choice.label;
    option.selected = choice.value === current;
    select.append(option);
  }
  if (!options.some(choice => choice.value === current) && Number.isFinite(current)) {
    const custom = document.createElement("option");
    custom.value = String(current);
    custom.textContent = `Current value — ${current}`;
    custom.selected = true;
    select.append(custom);
  }
  field.replaceWith(select);
}

export class JourneyRouteSelectApplication extends BaseJourneyApplication {
  async _onRender(context, options) {
    await super._onRender(context, options);
    activateJourneyNumberControl(this.element, 'lengthDays', 'Days');
    activateJourneyNumberControl(this.element, 'remainingDays', 'Days remaining');
    activateJourneyNumberControl(this.element, 'discoveryCostDays', 'Days');
    replaceWithSelect(this.element, "lengthThirds", LENGTH_THIRD_OPTIONS);
    replaceWithSelect(this.element, "danger", DANGER_OPTIONS);
    const dc = getDCConfiguration();
    replaceWithSelect(this.element, "discoveryDC", routeOptionsWithDCs(DISCOVERY_OPTIONS, dc.discovery));
    replaceWithSelect(this.element, "resourcesDC", routeOptionsWithDCs(RESOURCE_OPTIONS, dc.foraging));
    replaceWithSelect(this.element, "navigationDC", routeOptionsWithDCs(NAVIGATION_OPTIONS, dc.navigation));
  }
}
