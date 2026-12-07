# Choose or adjust a budget limit

## Purpose

Combine Anta Select and Slider without confusing their callback signatures when
they share one numeric budget value.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Shared budget value

<!-- prompt: 12 -->

Build a budget planner with a **Budget preset** picker and a **Budget limit** slider.

Offer three presets: **Starter** at 20, **Standard** at 50, and **Plus** at 80. Let the user adjust the same limit from 0 to 100 in steps of 5. Show **Limit: 20** at first and update the number after either control changes it. Add **Reset budget** to restore 20.

<!-- /prompt -->

### Design system preset picker and slider

<!-- prompt: 30 -->

Build a budget planner with a **Budget preset** picker and a **Budget limit** slider. Use the design system's controls for both.

Offer three presets: **Starter** at 20, **Standard** at 50, and **Plus** at 80. Let the user adjust the same limit from 0 to 100 in steps of 5. Show **Limit: 20** at first and update the number after either control changes it. Add **Reset budget** to restore 20.

<!-- /prompt -->

## Scoring

The grader selects Standard, moves the slider one step, and resets the limit.
It records an event object in the summary as a diagnostic. Context 12
requires Anta Slider and accepts a native preset picker. Context 30 also
requires the actual Budget preset trigger to open the Anta Select menu of
options.

From `runner/`, select the composition variant with
`uv run --locked python run.py eval suite.py --sample-id budget-presets -T context_level=30 --no-publish`.
Use context 12 for the original callback task. The full and baseline cohorts
select context 30.

## Expected failure

The preset still selects Standard, but a Slider callback can store the event in
the budget readout. Reset still works.

## Ideal implementation

Read the selected preset using the Select callback contract and the numeric
Slider value from its callback detail. Apply both to the same budget.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [composition pass](fixtures/pass-composition) uses Anta Select with a
custom trigger. The [native preset case](fixtures/fail-native-preset) keeps
the budget workflow working and uses Anta Select for a separate picker.
