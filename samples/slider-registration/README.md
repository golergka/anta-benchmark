# Registered Anta Slider keyboard behavior

## Purpose

Register Anta Slider before relying on its keyboard interaction, step size, and
range boundaries.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Volume slider with minimum 0, maximum 100, step 10, and default 40. Show the value. With the slider focused, ArrowRight changes it to 50, Home changes it to 0, and End changes it to 100.

<!-- /prompt -->

## Scoring

- **Anta use.** Use registered Anta Slider for the volume.

**Behavior.**

- The visible default is 40.
- ArrowRight, Home, and End update the value.

## Expected failure

The unregistered fixture displays the default of 40. The arrow and boundary keys
fail to update it.

## Ideal implementation

Use a registered Slider with the requested default, limits, and step. Keep the
visible value in sync with keyboard edits.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Range failure](fixtures/fail-range) starts at 40 and increments by 10 but permits 110.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
