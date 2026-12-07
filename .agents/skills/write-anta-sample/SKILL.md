---
name: write-anta-sample
description: Write or revise an Anta benchmark sample, including adoption of a production failure, prompt variants, its private README, scoring, and reference fixtures. Use for sample design and grader changes.
---

# Write an Anta benchmark sample

Define the Anta decision before designing the task. Describe the component,
API contract, setup step, or composition that the sample exercises. Explain
what mistake the sample can catch and what consequence makes it observable.

## Adopt a production failure

1. Read the original request, agent transcript, and submitted source at the
   original revision. Record the Anta revision and which guides, examples, and
   APIs the agent used.
2. Identify the decision, the observable consequence, and the outcomes that
   still worked. Mark causes that the evidence leaves uncertain.
3. Choose the [failure classes](../../../samples/FAILURE-CLASSES.md) that the
   grader or fixtures can establish. Record them in
   [the sample metadata](../../../samples/failure-classes.json).
   Use `onboarding` for installation, imports, styles, or registration.
   Record app-owned behavior separately.
4. Describe the failure and accepted solutions in the sample README before
   writing the grader. A different component can exercise the same class
   if it preserves the decision and its consequence.

## Write the task

- Use an unnumbered, descriptive kebab-case ID for the directory in `samples/`.
  Use a plain-language title in the sample README.
- Put the task in the sample README's `## Prompt` section. Place the default
  task between `<!-- prompt -->` and `<!-- /prompt -->`. The runner sends
  only the text inside the selected block.
- If a sample has variants, give each distinct task a descriptive subheading.
  Use `<!-- prompt: 20 -->` for a non-default context level. Keep the IDs
  used by saved results. If IDs share identical prose, list them in one
  marker, for example `<!-- prompt: 0, 20 -->`.
- Start with the smallest task that preserves the Anta decision. Match the
  original request's specificity. Remove unrelated screens, branding, and
  requirements.
- Read the agent-visible starter and the selected prompt before cutting a
  detail. State the requested outcome and keep requirements the agent cannot
  infer, including compatibility and accessibility contracts. Let the
  starter show the existing workflow. Keep test inputs and action sequences in
  the grader. If the grader requires a label, value, or structure that the
  agent cannot infer, keep it in the prompt or flag the mismatch for review.
  Preserve the differences between prompt variants.
- Describe observable outcomes in product terms such as “date picker” or
  “status badge.” Keep Anta component names, API choices, failure hints, and
  grader rules out of agent prompts.
- Keep the Anta cue in the runner's shared developer instructions. In
  `onboarding`, ask the agent to install `@antadesign/anta`. Omit package
  names from regular prompts. The existing UI migration prompt names Anta
  directly.
- Leave the app empty for greenfield samples. For tasks that extend an app,
  put its code in `starter/src/` and select `starter-apps` or `baseline`.
  Keep private files outside the starter.
- In `starter/project.json`, set `name` to a lowercase, hyphenated package
  name and `title` to the browser title. Use the app's identity for both.
  Keep the sample ID, Anta component, and fix out of the app identity.
  Greenfield samples use `starter-project`.

## Write a migration starter

When the starter demonstrates the full workflow, use the shared task wording.

> Migrate this UI to Anta. Preserve its existing behavior.

Make the existing app pass the behavior checks before migration. Show each
library decision through product behavior and accessible controls. Use product
terms in source filenames, identifiers, comments, CSS selectors, project
metadata, and accessible names. For example, use `location` for hierarchical
links in an incident header. Keep standard HTML elements and ARIA roles.

Keep the component targets and any hints in the private sample README. Prefer
an independent Anta-use check for each working control, including the
relationships that make the combination useful. Reuse the starter for a
behavior-passing fixture with `"starter": true` in `expected.json`. Any files in
that fixture's `src/` replace the corresponding starter source files.

## Set up Anta for the task

Set `setup` in [the sample metadata](../../../samples/failure-classes.json)
only when the default is insufficient. Keep setup constant across variants.

| Anta decision | Starting state | `setup` |
| --- | --- | --- |
| Component choice or contract | The runner activates Anta and its styles. | Omit. Use `preconfigured` if the sample also records a historical onboarding failure. |
| Setup with Anta installed | The agent activates Anta or extends a starter. | Omit to accept any working route. |
| Required import route | The agent must use a specific route. | Set `bundle` or `granular`. |
| Installation | Anta is absent. The benchmark registry serves the evaluated package. | Set a route only if the task requires one. |

If the task requires a route, state it without import paths. Add a working
fixture that uses the alternate route and fails the shared source check.
For an installation task with an empty app, check the dependency and build
behavior separately. The runner checks the installed package against the
benchmark checkout.

## Write the sample README

Read the prompt, grader, and fixtures before describing the sample. Use its
title as the level-one heading. Use these level-two headings in this order.

1. **Purpose** — Explain why the sample exists in terms of the Anta decision
   and failure class. For example, “Exercise Anta Slider's live-update and
   commit callbacks in a controlled range.” Link the Prompt section and the
   grader. If the starter already uses Anta, identify the Anta setup or
   components relevant to the task.
2. **Prompt** — Include only the agent task text inside each prompt block.
   Keep private context, grading notes, and fixture links outside the blocks.
3. **Scoring** — Describe the behavior, Anta use, and source checks. Identify
   diagnostics and explain what the behavior reveals about the Anta contract.
4. **Expected failure** — Name the Anta mistake and show how it affects the
   interface or source. Record what still works. Identify controls as controls.
5. **Ideal implementation** — Explain which Anta APIs or public composition
   solve the task. Include supported alternatives that earn full credit.
6. **Origin** — Link the original source evidence and connect it to this
   sample. State that the origin is unknown when the evidence is unavailable.
7. **Grader reference cases** — Link `Reference failure` and `Reference pass`.
   Explain what they demonstrate, and include relevant alternative fixtures.

Keep the sample catalog limited to samples and their purpose. Keep trial
findings in the [lab journal](../../../LAB-JOURNAL.md). Store run artifacts
outside Git. Keep published run links out of the repository.
Preserve source evidence and existing evidence about unresolved causes.

If a sample measures guide discovery, give its `doc-targets.json` stable
topic IDs and the package path and heading for each target. Give each topic
a list of locations so the diagnostic can match older package versions.
The diagnostic records which guide text appears in the transcript and
carries no score. [Toolbar targets](../../../samples/onboarding-toolbar/doc-targets.json)

## Check the sample

Follow the [grader guide](references/grade-samples.md) for browser and source
checks, bias checks, and fixtures. Run the sample description tests.

```sh
python3 -m unittest discover -s runner/tests -p test_sample_descriptions.py
```

Run both fixtures through the production grader before committing a sample.
Record its cohort role and keep unfinished work outside this repository.
A fixture shows what the grader detects. A live submission shows what the
task elicits. Label authored fixtures as reference cases. When comparing
package versions, run the shared passing fixture on both packages. If a
reference requires a version-specific API, state which package supports it
and show the baseline implementation where one exists.

Use the [analysis skill](../analyze-anta-benchmark/SKILL.md) to investigate
live failures and refine a sample.
