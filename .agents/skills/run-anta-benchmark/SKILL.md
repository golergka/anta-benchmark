---
name: run-anta-benchmark
description: Set up, run, resume, or publish Anta benchmark evaluations. Use for runtime and account setup, cohort selection, and local fixture runs.
---

# Run the Anta benchmark

Use the pinned Anta submodule, the locked runner dependencies, and Luna at low
effort for comparison runs. Keep everything except the tested change fixed.
Before a comparison, run `pnpm test` on both Anta revisions and inspect
any fixture mismatch.
Use the Kiri skill for Docker work.

## Prepare the runner

From the repository root:

```sh
git submodule update --init anta
nvm install
nvm use
pnpm install --frozen-lockfile
pnpm --dir anta --filter @antadesign/anta --filter @antadesign/plot \
  --filter @antadesign/virtual-scroll --filter @antadesign/stickers \
  install --frozen-lockfile --ignore-scripts
cd runner
uv sync --locked
uv run --locked python build_runtime.py
```

The root `.nvmrc` selects the Node release from Anta. Activate it in every
shell that runs the benchmark or its checks. The runner builds Anta from the
submodule and records the Anta and runner revisions separately. Samples with
companion packages use Plot, Virtual Scroll, and Stickers builds from that
same revision.

The image installs Coloph Agent Runtime from the runner lockfile and verifies
the wheel hash.
Rebuild it after dependency or image input changes. Reuse it for prompt and
grader edits. If Docker storage has a limit, measure host allocation above
idle. Include builds, caches, and container writes. Leave space for
cancellation.

## Configure authentication and publishing

The runner can use a Codex CLI sign-in from the host. Renew an expired
session in the host CLI. To use a separate account, set `CODEX_HOME` in
`runner/.env.codex` to the directory that contains that account's `auth.json`.
The file setting takes precedence over the shell setting.

Without a file-based sign-in, enable device code login:

```sh
uv run --locked python run.py login
```

Docker stores this login in a private volume. Use `--auth-volume <name>` to
select a volume. All workers in an evaluation share the selected account's
quota.

The runner publishes completed evaluations by default. Configure the
destination first. If the run must remain local, pass `--no-publish` and record
why. Publish completed logs when a temporary publishing hold clears. Return the
verified Hugging Face Inspect link. [Publishing and live viewing](references/publishing.md)

## Use hyperparallelization

Run independent tasks in parallel at every stage. Split review and checks
across agents. Check account access and publication settings while you
check code. Prepare one Anta package and reuse the runtime image.

Use one controller. New evaluations start with eight parallel samples.
Use `--max-samples` to select a different limit. Check CPU, memory, disk
space, and retries before you raise the limit. Keep enough free space for
the remaining workers and publication.

Use Inspect to change the limit during a run. A lower limit lets active
samples finish. Pass the intended limit to a separate retry command.

```sh
uv run --locked inspect ctl task list
uv run --locked inspect ctl config <task-id> --max-samples 4 --reason "Resource limit"
```

Use a fixed shuffle seed for a full evaluation. Starter builds and faster
samples can then overlap. Use a clean commit so a retry can keep completed
samples.

## Select and run samples

Run commands from `runner/`. Give each evaluation a short name.

```sh
uv run --locked python run.py eval --name "Smoke sample" smoke.py --no-publish
uv run --locked python run.py eval --name "Anta full benchmark" suite.py \
  -T cohort=full -T agent_effort=low --max-samples 8 --sample-shuffle 710 \
  --continue-on-fail --retry-on-error=1
```

| Cohort | What it selects |
| --- | --- |
| Default, with no cohort | Greenfield samples with the default prompt or the selected context level. |
| `full` | One prompt per sample, including all regular and onboarding tasks. Publishes one Inspect log. |
| `baseline` | One prompt per non-onboarding sample. Prefers the calibrated level, then the default, then the highest level. |
| `onboarding` | Seven installation and migration samples that start without Anta. |
| `migration` | Eight existing UI migrations with working native starters and preconfigured Anta. |
| `starter-apps` | Non-onboarding samples with a starter app. Use `-T context_level=<level>` to select a variant. |
| `reproductions` or `controls` | Recorded variants with a target failure or a passing control. Omit `context_level`. |

- Pick individual samples with `--sample-id`. Find IDs in the [sample catalog](../../../samples/README.md).
- Filter a cohort with `-T failure_class=<class>`. Comma-separated classes require a sample to have all listed classes. [Failure class definitions](../../../samples/FAILURE-CLASSES.md)
- With `suite.py`, choose effort through `-T agent_effort=<effort>`. The default model is `gpt-5.6-luna`. Ask before using another submission model.
- Set concurrency with `--max-samples`, labels with `--tags`, and a log parent directory with `--log-dir`.
- For a focused Tabs test, use `two_views.py` in place of `suite.py`.

Each worker receives the selected prompt, its starting app, and the shared
cue `Use anta.design.` The prompt comes from the sample README. The runner
copies the grader after the agent turn ends.

In Inspect, **Input** shows the task from the sample README. Find the shared
cue under **Messages → system → 1**, below the permissions text.

Regular workers have no direct network access and receive the built Anta
package and source. Onboarding workers use a local npm registry that
serves the evaluated tarball. Their proxy allows selected public docs and
npm access and blocks benchmark sources. A separate controller proxy allows
the ChatGPT and authentication services.

## Resume an interrupted evaluation

Use the last Inspect log and the same clean runner revision, Anta package,
and Docker image. Inspect keeps completed submissions, including submissions
with failed checks, and retries interrupted or errored samples. For historical
sample IDs, use the runner revision recorded in the log.

```sh
uv run --locked python run.py retry path/to/run.eval --max-samples 10
```

## Run grader fixtures

From the repository root, run the full test suite after you install the
pinned dependencies.

```sh
pnpm test
```

This command builds the matching runtime image, prepares the checked-out Anta
package, and runs the runner tests and all regular and onboarding fixtures.
It clears both fixture selection variables. The tests make no model calls.

For a focused test, prepare the runtime and package first. From `runner/`,
select regular fixtures with `ANTA_FIXTURE_SAMPLES` or onboarding fixtures
with `ANTA_ONBOARDING_SAMPLES`. Both variables take space-separated sample IDs.

```sh
uv run --locked python checkout_package.py
ANTA_FIXTURE_SAMPLES=menu-registration uv run --locked python -m unittest discover -s tests -p test_graders.py -v
```

For onboarding fixtures, use `-p test_onboarding.py`. Each fixture's
`expected.json` lists the score and named checks to compare with the result.

For score analysis and change comparisons, use the
[analysis skill](../analyze-anta-benchmark/SKILL.md).
