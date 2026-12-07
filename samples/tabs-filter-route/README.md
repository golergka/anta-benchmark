# Keep the Activity route while filtering

## Purpose

Apply registered Anta Tabs selection to routing while keeping the filter state
local to the active view.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build **Overview** and **Activity** tabs. Selecting Activity must set `view=activity` in the URL. Add a visible **Filter** field that filters the Activity list without changing the selected tab or its URL. Include both error entries and other activity.

<!-- /prompt -->

## Scoring

**Anta use.** The view selector uses a registered Anta Tabs strip.

**Behavior.** Selecting Activity updates the route and selected tab. Filtering
changes the records and preserves the Activity route and selection.

## Expected failure

The unregistered strip can render labels but cannot open Activity. The route and
post-navigation filter checks fail.

## Ideal implementation

Register the tab elements and apply the requested route. Keep the filter
independent so editing it preserves the Activity route and selection.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
