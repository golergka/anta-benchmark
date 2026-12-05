# Brightness slider

## Purpose

Choose Anta Slider's rail-click behavior explicitly while preserving its
keyboard adjustment.

**Starter app.** The supplied code already uses Anta `Slider`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a Brightness slider below Volume. It should start at 20, cover 0 through 100, and let users click the slider bar to jump to a level. Show the current brightness.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts at 20.
- Keyboard adjusts brightness.
- Clicking the bar jumps.

**Anta use.** The grader requires an Anta Slider for Brightness.

## Expected failure

The default drag-only setting preserves the starting value and keyboard step.
Clicking the rail leaves the value unchanged.

## Ideal implementation

Set `trackClick="jump"` on the Brightness Slider and update the readout from the
requested value.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Native behavior fixture](fixtures/fail-native) separates working slider behavior from Anta use.
