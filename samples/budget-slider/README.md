# Update a budget with a slider

## Purpose

Read the numeric value from Anta Slider's change callback. The preset picker
updates the same budget value.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build a budget planner with a slider named **Budget limit**. The slider starts at 20 and ranges from 0 to 100 in steps of 5. Add a preset picker for 20, 50, and 80. Below the controls, show **Limit: 20** initially and update the number whenever the limit changes. Add a **Reset budget** action that restores 20.

## Scoring

**Anta use.** The budget control is an Anta Slider.

**Behavior.** The readout starts at 20, moves to 25 and back to 20, and resets
after an edit. Selecting presets sets the budget to 50, 80, and 20 in sequence.

**Diagnostic.** The grader records an event string in the readout.

## Expected failure

The reference feeds the event argument into numeric state. The initial summary
works, but an adjustment can display an event string.

## Ideal implementation

Use the second argument of Slider's `onValueChange` and store its numeric
`value`. Connect the slider and preset picker to the same budget value.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [missing presets fixture](fixtures/fail-missing-presets/) changes and resets
the budget with the slider but lacks the preset picker.
