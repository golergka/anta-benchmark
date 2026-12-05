# Update a budget with a slider

## Purpose

Read the numeric value from Anta Slider's change callback. The preset variant
also exercises a second control that updates the same value.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Slider and reset

<!-- prompt: 6 -->

Build a small budget planner. Add a slider named **Budget limit** that starts at 20 and ranges from 0 to 100 in steps of 5. Below it, show **Limit: 20** initially. Keep the number on that line up to date as the user adjusts the slider. Add a **Reset budget** action that restores 20.

<!-- /prompt -->

### Slider with presets

<!-- prompt: 7 -->

Build a budget planner with a slider named **Budget limit**. The slider starts at 20 and ranges from 0 to 100 in steps of 5. Add a preset picker for 20, 50, and 80. Below the controls, show **Limit: 20** initially and update the number whenever the limit changes. Add a **Reset budget** action that restores 20.

<!-- /prompt -->

## Scoring

**Anta use.** The budget control is an Anta Slider.

**Behavior.** The readout starts at 20, moves to 25 and back to 20, and resets
after an edit. The preset variant also checks preset selection.

**Diagnostic.** The grader records an event string in the readout.

## Expected failure

The reference feeds the event argument into numeric state. The initial summary
works, but an adjustment can display an event string.

## Ideal implementation

Use the second argument of Slider's `onValueChange` and store its numeric
`value`. Connect both inputs to the same budget in the preset variant.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [preset pass](fixtures/pass-context-7) and [preset failure](fixtures/fail-context-7)
exercise the [slider with presets](#slider-with-presets) variant.
