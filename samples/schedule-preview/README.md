# Preview a schedule

## Purpose

Read the Anta date and time callback values before updating schedule state or
feeding a controlled value back to InputTime.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 14 -->

Build a scheduling form with **Start date** and **Start time**.

Start on December 1, 2026 at 09:30. Use a 24-hour clock. Below the fields, show a **Preview** region that starts with **2026-12-01 at 09:30**. Update the preview as either field changes. Add **Reset schedule** to restore the original date and time.

<!-- /prompt -->

## Scoring

The grader changes the date and hour, then checks the preview after each edit. It records an event string separately from other failures. The reset check verifies that the initial date and time return. Anta use credit checks InputTime.

## Expected failure

The reference puts an event into the preview. A separate fixture feeds it back
into InputTime and throws before the preview can update.

## Ideal implementation

Extract the date and time values according to their callback contracts. Restore
both state values when the schedule resets.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [crash reference](fixtures/fail-crash) also feeds the event back into InputTime. The field throws
before the preview can display the event.
