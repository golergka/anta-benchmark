# Inline calendar

## Purpose

Apply Anta Calendar's requested date through the state callback when the app
controls selection.

**Starter app.** The supplied code already uses Anta `InputDate`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

On the scheduling page, show the date picker inline. Picking a day should update the existing draft preview immediately.

<!-- /prompt -->

## Scoring

**Behavior**

- Initial draft.
- Picking a date updates the draft.
- Picked date stays selected.

**Anta use.** The grader requires a visible Anta Calendar.

## Expected failure

The reference copies a value-change handler from another control. The default
date shows, but choosing another day updates neither the draft nor the selected
day.

## Ideal implementation

Use Calendar's `onStateChange` to apply the requested date. Drive the Calendar
and the displayed draft from the same date.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Native inline picker](fixtures/fail-native/) with full behavior credit.

The [frozen draft fixture](fixtures/fail-frozen-preview/) selects an ISO-labeled day while the visible draft retains its old date.
