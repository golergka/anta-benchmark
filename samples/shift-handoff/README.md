# Hand off the operations shift

## Purpose

Migrate two report surfaces. The first needs explicit regions, independent
scrolling, and rich copy of the current report. The other contains both a
clipped paragraph and independent service details.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

<!-- /prompt -->

## Scoring

**Behavior.** Scroll the log without moving its actions, refresh and inspect
the actual clipboard text and HTML, expand and collapse the note, and check
that paging the owner leaves the service details in their prior state.

**Anta use.** The report and coverage each use an Anta Card surface. Check that
operations controls are in the public header, body, and footer regions and that
the copy control is an Anta Copy. Check that the note uses expandable Anta Text
and that the service details use Anta Expander. The paging action can sit
beside the disclosure or in its actions region.

## Expected failure

The native starter preserves the report and its interactions but misses the
Anta composition. Replacing only the outer structure can leave an otherwise
working hand-built preview outside the Text contract.

## Ideal implementation

Use Card for both surfaces. Put the report heading and refresh action in its
header and the copy action in its footer. Give the report body its own named
scrolling region. Use ButtonCopy for formatted copy, Text for overflow
disclosure, and Expander with a separate action for the service details.
Equivalent Anta Card layouts earn the same credit.

## Origin

Authored migration scenario.

## Grader reference cases

These hand-authored fixtures check the grader. A live run gives the agent
the native starter and scores the app that the agent submits.

- [Reference pass](fixtures/pass/) uses the public Card regions and the copy
  and disclosure primitives.
- [Reference failure](fixtures/fail/) runs the working native starter.
- [Native note reference](fixtures/fail-partial/) retains only the hand-built note preview.
