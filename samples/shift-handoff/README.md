# Hand off the operations shift

## Purpose

Migrate two report surfaces. The first needs explicit regions, independent
scrolling, and rich copy of the current report. The other contains both a
clipped paragraph and independent service details.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Update the shift handoff to use the project's design system. Keep the two sections and the current workflows.

- **Operations report** keeps **Refresh report** next to the heading and **Copy handoff** below the scrolling **Shift log**. Both actions stay reachable while reading the last check.
- Refreshing updates the report. Copying after refresh must include the latest handoff heading and emphasized status in both usable text and formatted clipboard content.
- In **Overnight coverage**, keep the short note preview with **Show more** and **Show less**. **Billing service** separately opens and closes its on-call details. **Page owner** must work without opening or closing those details.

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

Use CardLayout with CardHeader, CardBody, and CardFooter for the report, and
Card for the coverage. Equivalent supported Anta layouts receive credit. Use
ButtonCopy for formatted copy, Text for overflow disclosure, and Expander with
a separate action for the service details.

## Origin

Authored migration scenario.

## Grader reference cases

- [Reference pass](fixtures/pass/) uses both Card layouts and the copy and disclosure primitives.
- [Reference failure](fixtures/fail/) runs the working native starter.
- [Native note reference](fixtures/fail-partial/) retains only the hand-built note preview.
