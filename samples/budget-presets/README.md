# Choose or adjust a budget limit

## Purpose

Combine Anta Select and Slider without confusing their callback signatures when
they share one numeric budget value.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 12 -->

Build a budget planner with a **Budget preset** picker and a **Budget limit** slider.

Offer three presets: **Starter** at 20, **Standard** at 50, and **Plus** at 80. Let the user adjust the same limit from 0 to 100 in steps of 5. Show **Limit: 20** at first and update the number after either control changes it. Add **Reset budget** to restore 20.

<!-- /prompt -->

## Scoring

The grader selects Standard, moves the slider one step, and resets the limit. It records an event object in the summary separately from other failures. Anta use credit checks the slider and the Anta Select menu anchored to the preset picker. The behavior
checks also accept a native preset picker.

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

The [native preset fixture](fixtures/fail-native-preset/) passes behavior and fails Anta use.
