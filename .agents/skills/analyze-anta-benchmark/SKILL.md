---
name: analyze-anta-benchmark
description: Diagnose Anta benchmark failures, replay saved submissions, compare candidate changes, and write score deltas in the lab journal.
---

# Analyze Anta benchmark results

Open the sample in Inspect. Sample Status shows whether it finished.
Scoring shows behavior, Anta use, and source checks. A full pass requires
full credit on every applicable score.

## Diagnose a failure

1. Read the failed check and the sample README.
2. Read the transcript and submitted app source. Identify the Anta API or
   setup decision and its visible or source-level result.
3. If the score disagrees with the app, replay the saved submission before
   changing the grader. A failed check alone cannot establish the cause.
4. Classify the outcome as target failure, partial match, different failure,
   pass, or execution error. Count execution errors separately.

Print results per sample and epoch:

```sh
uv run --locked python calibration_results.py logs/my-batch/*.eval
```

Run that command from `runner/`. To view a submitted app locally, also run
the artifact server from `runner/`:

```sh
python3 -m http.server 18765 --bind 127.0.0.1 --directory .build/artifacts
```

The sample's Inspect result links to the app and source browser. The browser
separates agent-edited source from the rest of the project and shows the
prompt, sample notes, and grade. Set `ANTA_PREVIEW_ORIGIN` before evaluation
to use another origin. If the preview fails, read the local `grade.json` in
the sample artifact directory. [Grader fixture commands](../run-anta-benchmark/SKILL.md#run-grader-fixtures)

## Compare a change

Use separate checkouts when building candidate and reference revisions.
Package preparation cleans Anta's build output. Keep the prompt, starter,
model, effort, runtime, and grader fixed. Replay the same submissions against
both packages for a library comparison. Run fresh submissions to estimate
changes in agent performance. For a grader comparison, replay the same saved
apps with both graders.

For package-format experiments, check normal consumer builds, SSR, worker
imports, explicit registration, styles, exports, and dependency isolation.
Report download and installed sizes with agent results. Keep packaging changes
within standard build options and package metadata. Preserve the library's
non-functional requirements when choosing a candidate.

If you compare prompt variants, add one relevant dependency at a time. Start
with the closest caller, neighboring control, or state transition. Run
independent variants in parallel. For a reproduction rate, keep the inputs
fixed and count every completed attempt.

## Report the result

Put durable evaluation findings in the [lab journal](../../../LAB-JOURNAL.md).
Lead with score changes or unchanged scores. Identify the metric and give
before and after values. For percentage-based metrics, use percentage points
for the change. Include counts for small cohorts.

Group results by change and summarize the tested mechanism. Give enough
provenance to reproduce the comparison. Keep raw logs outside Git. Local
run identifiers can accompany the setup details. Keep public run URLs
outside the repository. Report a reproduction count or diagnostic as such
when benchmark scores are unavailable.

## Read diagnostics

Read raw grader diagnostics in `runner/.build/artifacts/<worker>/grade.json`.
For an execution error, use the diagnostic ID from Inspect to find
`runner/.build/errors/<id>.log`.

In the toolbar migration, **Anta documentation exposure** in the transcript
shows which tracked guide text appeared in tool output. Metadata includes the
exact package, event IDs, and line ranges. A read can return a body excerpt
or heading. Missing transcript evidence leaves exposure unknown. The
diagnostic carries no benchmark score.
[Toolbar documentation targets](../../../samples/onboarding-toolbar/README.md)

The renderer report in `diagnostics.rendererConfiguration` tracks Anta's
renderer and factory. It includes browser observations and, where available,
Next.js serve and prerender observations. A confirmed mismatch affects Anta
use. See the [fixture guide](../run-anta-benchmark/SKILL.md#run-grader-fixtures)
for the checks without inference.
