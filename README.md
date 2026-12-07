# Anta benchmark

The benchmark measures how coding agents use Anta to build working interfaces.
It identifies recurring mistakes in component choice, API use, and setup so
Anta maintainers can evaluate changes to the library and its documentation.

Each evaluation builds Anta from the commit pinned in the `anta/` submodule.
The default pin combines the [official Anta 0.3.41 release](https://github.com/antadesign/anta/commit/f86ca768859cf57377a11dc8a4b2ee89538317fa)
with the evaluated changes in the [benchmark fork](https://github.com/golergka/anta/tree/codex/benchmark-0-3-41-combo).
The benchmark uses explicit custom element registration.
The grader records app behavior, Anta use, and any source requirements as
separate scores.

## Try a grader locally

Fixtures are small apps with known scores. You can run them without a model
account or a Hugging Face token.

1. Install Git, nvm, pnpm 10.11.1, uv, and Docker. The runner requires Python 3.11 or later.
2. From the repository root, follow the [runner setup](.agents/skills/run-anta-benchmark/SKILL.md#prepare-the-runner) to install locked dependencies and build the runtime.
3. From `runner/`, build the pinned Anta package and test the Menu registration fixtures.

```sh
uv run --locked python checkout_package.py
ANTA_FIXTURE_SAMPLES=menu-registration uv run --locked python -m unittest \
  discover -s tests -p test_graders.py -k test_passing_and_failing_submissions -v
```

The test passes when the grader gives each fixture its expected score,
including the fixture that omits registration.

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

Live evaluations require a Codex account with access to the selected model.
The runner publishes completed evaluations by default. To review a smoke run
locally, configure [Codex authentication](.agents/skills/run-anta-benchmark/SKILL.md#configure-authentication-and-publishing)
and run this command from `runner/`.

```sh
uv run --locked python run.py eval --name "Local smoke test" smoke.py --no-publish
```

- [Run or resume an evaluation](.agents/skills/run-anta-benchmark/SKILL.md).
- [Investigate a failure or compare a change](.agents/skills/analyze-anta-benchmark/SKILL.md).
- [Review past score changes](LAB-JOURNAL.md).

## Before a public release

- Check that a fresh clone can fetch the Anta submodule and the Coloph dependencies without credentials. [Runner manifest](runner/pyproject.toml)
- Confirm redistribution terms for the benchmark code, prompts, and fixtures. Anta has its own [license](https://github.com/golergka/anta/blob/4ef15e21220e4ff1b7e6275ab7833d0beb5cc6b9/LICENSE.md), [theme terms](https://github.com/golergka/anta/blob/4ef15e21220e4ff1b7e6275ab7833d0beb5cc6b9/theme-antithesis-license.md), and [third-party notices](https://github.com/golergka/anta/blob/4ef15e21220e4ff1b7e6275ab7833d0beb5cc6b9/NOTICES.md).
- Review the branches and history that will become public, including linked Inspect results. Keep the ignored account settings, logs, and sessions under `runner/` private.
- Before publishing a result, review the Inspect log, app, and source for private material. To omit raw sessions from a manual upload, use `publish.py --exclude-sessions`. [Publishing guide](.agents/skills/run-anta-benchmark/references/publishing.md)
