# Tab from the selected tab into its panel link

## Purpose

Keep focus navigation inside the panel that belongs to the selected Anta Tab.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build **Overview** and **Activity** tabs, with Overview selected initially. Give each tab an accessible panel with its own link. Pressing Tab from the selected tab should focus its panel's link. Hidden panels must stay out of the tab order.

<!-- /prompt -->

## Scoring

**Behavior**

- Tab from Overview reaches only the current panel link.
- Tab from Activity reaches only the current panel link.

Each check requires a selected tab, one visible associated panel, and focus
on that panel's link. Anta use requires a registered Anta Tabs strip.

## Expected failure

The reference leaves the Overview link reachable after Activity is selected. A
separate stylesheet failure prevents either panel from rendering.

## Ideal implementation

Use registered Tabs and matching TabPanels. Keep only the active panel exposed
so Tab from its selected tab reaches its own link.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-static-panel/) · [Reference pass](fixtures/pass/)

[Historical stylesheet failure](fixtures/fail-as-observed/) and [unregistered reference](fixtures/fail/) cover setup failures.
