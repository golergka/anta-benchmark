# Start time with a shared draft handler

## Purpose

Adapt Anta InputTime's callback to a shared draft updater that expects a value.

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

Copying the value-first handler sends an event to the updater. The initial time
still renders, but Save loses the edited time.

## Ideal implementation

Read the second argument's `value` before calling the shared updater. A
supported Anta Input is also accepted for this field.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
