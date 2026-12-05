# Switch activity views without losing search

## Purpose

Register both the Anta tab strip and individual tabs when adding view navigation
next to an existing search field.

**Starter app.** The supplied code already uses Anta `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 20 -->

Use the existing activity page and working search field. Add tabs for **Timeline** and **Mentions**, starting on **Timeline**. Switching views must update the list and selected state. Typing a search query must still work after switching views, and the two filters must combine.

<!-- /prompt -->

## Scoring

**Behavior**

- Existing search filters the default view.
- Tabs switch view and preserve the search term.
- Changing the search filters the new view.

**Anta use.** The grader requires a registered Anta Tabs strip and two registered Anta Tab elements.

## Expected failure

The strip and search field are registered in the failure. Search works on
Timeline, but Mentions never becomes selected because the tabs themselves are
unregistered.

## Ideal implementation

Register the strip and each tab. Apply the requested view and keep the existing
search state across selections.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
