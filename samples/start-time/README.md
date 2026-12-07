# Start time

## Purpose

Distinguish Anta InputTime's event-first value callback from the neighboring
date field's handler.

**Starter app.** The supplied code already uses Anta `Button` and `InputDate`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a start-time field beside the start date. Initialize it from the draft and save edits in HH:mm format.

<!-- /prompt -->

## Scoring

**Behavior**

- Initial time.
- Save edited time.

**Anta use.** The grader accepts Anta InputTime or Anta Input for Start time.

## Expected failure

The reference copies the date handler and stores the InputTime event as the
edited time. The initial time appears, but Save fails to report the new value.

## Ideal implementation

Read `value` from InputTime's callback detail before saving. The grader also
accepts Anta Input for the edited time.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [malformed receipt](fixtures/fail-malformed-receipt/) preserves time editing but fails the save check.
