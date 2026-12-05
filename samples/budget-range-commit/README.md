# Apply a budget range after a drag

## Purpose

Distinguish Anta Slider's live value requests from its commit callback so a drag
can update a draft without applying it to the report.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a budget range with minimum and maximum values. Both limits use steps of 10 from 0 to 100. Start at 20 to 80. Show two readouts labeled **Draft range** and **Report range**.

Update the draft while the user drags a slider. Keep the report on the previous range until the pointer is released. An arrow-key step updates both readouts immediately.

<!-- /prompt -->

## Scoring

**Anta use.** One or two registered Anta Slider hosts provide two slider
controls.

**Behavior.** Both readouts start at 20 to 80. A held drag changes only the
draft, release applies it, and an arrow step updates both readouts immediately.

## Expected failure

The reference writes to the report from `onValueChange`. The report updates
while the pointer is down. Initial values, the release readout, and keyboard
changes still pass.

## Ideal implementation

Use Slider's `onValueChange` for the draft and `onValueCommit` for the applied
range. Slider commits at the end of a drag and after each arrow step. One
two-thumb Slider or two separate Sliders qualify. [Slider callback contract](https://github.com/golergka/anta/blob/cb2704e00ca61cf0a939b127a55a0edb965efcd2/docs/components/slider.md#managing-the-value)

## Origin

This sample extends an observed pattern of routing Anta callback values to the
wrong state. The specific change-versus-commit mistake has no documented
production instance. [Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/benchmarks/anta-agent-findings.md#api-assumptions--code-that-type-checked-with-the-wrong-meaning)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Two-slider reference](fixtures/pass-two-sliders/) covers separate endpoints.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
