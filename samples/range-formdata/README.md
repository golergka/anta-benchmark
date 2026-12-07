# Submit an Anta slider value after a keyboard change

## Purpose

Submit the current Anta Slider value through its form association after a
keyboard adjustment.

**Starter app.** The supplied code already uses Anta `Slider`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Fix the existing **Volume** slider so keyboard edits update the displayed value. Submit the current volume through native FormData and show it in the receipt.

<!-- /prompt -->

## Scoring

**Behavior**

- The labeled Volume slider starts at 40 with the required range and step.
  Two ArrowRight presses change the displayed value to 42.
- Submitting the form displays 42, and the form's `volume` entry contains 42.

**Anta use.** The Volume control exercised by the keyboard check must be a
registered Anta Slider.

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

The [wrong-range fixture](fixtures/fail-range/) reaches 42 with an upper bound
of 50. The [native Volume fixture](fixtures/fail-native-volume/) submits the
correct native field value and uses Anta Slider for a separate control. The
reference pass uses Anta for both controls.
