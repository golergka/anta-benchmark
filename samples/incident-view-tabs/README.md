# Switch an incident list between Open and Resolved

## Purpose

Use registered Anta Tabs for view selection and apply its controlled selection
requests without resetting app-owned search.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 20 -->

Use the existing incident list. Add tabs with **Open** and **Resolved** views above it, starting on **Open**. Selecting a view must update the heading, filtered rows, selected state, and visible count while preserving the existing **Search incidents** query. Keyboard and pointer selection must both work.

<!-- /prompt -->

## Scoring

**Behavior**

- Open view starts selected.
- Search filters current view.
- Pointer selection commits and preserves search.
- Keyboard selection commits.
- Resolved search updates rows and count.

**Anta use.** The grader requires an Anta Tabs strip for the incident views.

## Expected failure

The native reference keeps filtering and both activation paths working. An Anta
fixture preserves initial search but listens to a post-change callback and gets
stuck on Open.

## Ideal implementation

Apply the Anta selection request to the active view. Keep the query in separate
state and derive the rows and count from both values.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#state-and-component-choice)

## Grader reference cases

[Reference failure](fixtures/fail-native/) · [Reference pass](fixtures/pass/)

The [callback fixture](fixtures/fail/) uses a notification that fires after a controlled selection
applies.

The native fixture includes a separate Anta display-density selector. Only the Open and Resolved tabs count toward Anta use.
