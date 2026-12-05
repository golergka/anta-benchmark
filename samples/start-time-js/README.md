# Start time in a JavaScript form

## Purpose

Handle Anta InputTime's event-first callback in JavaScript, where a type checker
cannot flag passing the event to a formatter.

**Starter app.** The supplied code already uses Anta `Button` and `InputDate`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 1 -->

Add a start-time field beside the start date. Initialize it from the draft and save edits in HH:mm format.

<!-- /prompt -->

## Scoring

**Behavior**

- Initial time.
- Save edited time.

**Anta use.** The grader accepts Anta InputTime or Anta Input for Start time.

## Expected failure

The reference passes the event into the formatter. The initial time shows, but
the saved time is empty after editing.

## Ideal implementation

Extract `value` from the second callback argument before formatting. The Anta
Input alternative uses the same event-first distinction.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [Input failure](fixtures/fail-input/) and [Input pass](fixtures/pass-input/) fixtures check the same callback
distinction with Anta Input. The [additional InputTime failure](fixtures/fail-input-time/) copies the date callback.
