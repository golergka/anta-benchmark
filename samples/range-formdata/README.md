# Submit an Anta slider value after a keyboard change

## Purpose

Submit the current Anta Slider value through its form association after a
keyboard adjustment.

**Starter app.** The supplied code already uses Anta `Slider`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

In the existing settings form, add a slider labeled **Volume**, named `volume`, starting at 40 with a 0–100 range and step 1. Focus the slider and press ArrowRight twice, then submit. Show the changed value and a FormData receipt; both must contain the resulting numeric value 42.

<!-- /prompt -->

## Scoring

**Behavior**

- Keyboard changes displayed value.
- Receipt serializes changed number.

**Anta use.** The grader requires a registered Anta Slider for Volume.

## Expected failure

The reference moves the slider and updates the display. The receipt serializes a
fixed 40 instead of the new value.

## Ideal implementation

Give the registered Slider a form name. Read its value from FormData after the
requested keyboard step.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [wrong-range fixture](fixtures/fail-range/) reaches 42 but sets the upper bound to 50.
