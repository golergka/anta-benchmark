# Preview a schedule

## Purpose

Read the Anta date and time callback values before updating schedule state or
feeding a controlled value back to InputTime.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Schedule callbacks

<!-- prompt: 14 -->

Build a scheduling form with **Start date** and **Start time**.

Start on December 1, 2026 at 09:30. Use a 24-hour clock. Below the fields, show a **Preview** region that starts with **2026-12-01 at 09:30**. Update the preview as either field changes. Add **Reset schedule** to restore the original date and time.

<!-- /prompt -->

### Design system date and time fields

<!-- prompt: 30 -->

Build a scheduling form with separate **Start date** and **Start time** fields. Use the design system's controls for both, with a calendar picker for the date.

Start on December 1, 2026 at 09:30. Use a 24-hour clock. Below the fields, show a **Preview** region that starts with **2026-12-01 at 09:30**. Update the preview as either field changes. Add **Reset schedule** to restore the original date and time.

<!-- /prompt -->

## Scoring

The grader checks the preview after it changes the date and then the hour.
It records an event string as a diagnostic. It also checks that Reset
schedule restores the initial date and time.

Context 14 requires Anta InputTime and accepts a native date field. In
context 30, the preview must keep the edited date after the time changes.
The Start date field must use Anta Input. A date selection from its Anta
Calendar must update the preview.

From `runner/`, select the composition variant with
`uv run --locked python run.py eval suite.py --sample-id schedule-preview -T context_level=30 --no-publish`.
Use context 14 for the original callback task. The full and baseline cohorts
select context 30.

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

The [composition pass](fixtures/pass-composition) uses InputDate and labels
InputTime through its accessible group. The [native date case](fixtures/fail-native-date)
keeps the schedule workflow working and uses InputDate for a separate field.
