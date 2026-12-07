# Schedule in a dialog

## Purpose

Exercise InputDate's composed calendar and bounded, controlled value within the existing Dialog. See the [prompt](#prompt) and [grader](grader.mjs).

## Prompt

<!-- prompt -->

Complete the appointment dialog. Let people type a date or choose it from a calendar. Dates must be from June 10 through June 20, 2026, inclusive. Start at June 15, 2026. Scheduling must show the chosen date in YYYY-MM-DD form. Escape should first close the calendar and return focus to the date field, then close the dialog and return focus to the button that opened it.
<!-- /prompt -->

## Scoring

The grader checks typed and picked values, bounds, submission, and the two Escape actions. It checks the Anta date field's composed calendar and the existing Dialog.

## Expected failure

Omitting the bounds leaves outside dates selectable even though ordinary dates can still be entered and submitted.

## Ideal implementation

Use InputDate with min and max and accept its ISO value. Its composed Calendar provides date selection. Dialog handles the modal.

## Origin

This workflow sample has no known production origin.

## Grader reference cases

[Reference pass](fixtures/pass/) applies both bounds. [Reference failure](fixtures/fail/) leaves them off.

[Missing submission](fixtures/fail-no-submit/) uses a Date label and respects
calendar bounds but provides no scheduling action.
