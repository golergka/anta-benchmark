# Anta benchmark

The benchmark measures how coding agents use Anta to build working interfaces.
It identifies recurring mistakes in component choice, API use, and setup so
Anta maintainers can evaluate changes to the library and its documentation.

Each evaluation builds Anta from the commit pinned in the `anta/` submodule.
The grader records app behavior, Anta use, and any source requirements as
separate scores.

## Samples

The suite includes tasks that start from an empty app, tasks that extend a
starter app, and tasks that install Anta. Each sample contains an agent prompt,
an automated grader, and passing and failing fixtures. The runner extracts
the selected prompt block from the sample README and gives the agent that text
and any starter app. Grading material stays outside the agent workspace.

- Browse the [sample catalog](samples/README.md).
- Write a sample with the [authoring guide](.agents/skills/write-anta-sample/SKILL.md).
- Classify mistakes with the [failure class definitions](samples/FAILURE-CLASSES.md).

## Evaluation

- [Run or resume an evaluation](.agents/skills/run-anta-benchmark/SKILL.md).
- [Investigate a failure or compare a change](.agents/skills/analyze-anta-benchmark/SKILL.md).
- [Review past score changes](LAB-JOURNAL.md).
