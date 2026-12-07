# Long activity log

## Purpose

Exercise a virtual list's bounded rendering and reveal request alongside faceted filtering. The starter supplies 5,000 events.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Keep the supplied activity log scrollable and responsive by mounting fewer than 100 event rows at a time. Add a **Team** filter for **Alpha** and **Beta** and show the matching count. **Show event 4001** scrolls to that event when it matches the filter.

<!-- /prompt -->

## Scoring

**Behavior.** Check the initial count, bounded mounted rows, Alpha filter count and contents, and that the button reveals event 4001 after filtering. **Anta use.** Check the registered virtual list and the faceted menu.

## Expected failure

Omitting a reveal request leaves the distant event out of view while the list and filter still work.

## Ideal implementation

Use VirtualScroll with the filtered collection and a fresh reveal key for the selected index. Use SelectFaceted for the team filter.

## Origin

The origin is unknown. This sample exercises documented companion package behavior.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass). The failure preserves filtering but omits the reveal request.
