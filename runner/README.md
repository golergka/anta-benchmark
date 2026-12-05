# Anta benchmark runner

Coloph Agent Inspect runs coding agents and records their results in Inspect.
The runner builds the pinned Anta submodule and starts a fresh worker for
each sample. It grades the app after the agent's turn.

## Run the benchmark

Use the [run skill](../.agents/skills/run-anta-benchmark/SKILL.md) to prepare
the runtime, select samples, or resume a run. Its
[publishing reference](../.agents/skills/run-anta-benchmark/references/publishing.md)
covers public results and private live viewing.

## Investigate a failure

Use the [analysis skill](../.agents/skills/analyze-anta-benchmark/SKILL.md) to
inspect a grade, replay a saved app, or compare changes. Record durable score
findings in the [lab journal](../LAB-JOURNAL.md).

## Test the graders without inference

The [fixture commands](../.agents/skills/run-anta-benchmark/SKILL.md#run-grader-fixtures)
run authored apps through the production graders. Use the
[sample authoring skill](../.agents/skills/write-anta-sample/SKILL.md) to change
a task or its checks.
