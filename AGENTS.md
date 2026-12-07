# Work on the Anta benchmark

This project measures how coding agents choose, configure, and use Anta.
The Anta submodule pins the library revision used by the runner.
See the [project README](README.md) for the documentation index.

Use the `anta-benchmark` Codex project for benchmark work, including library
experiments that use an Anta checkout. Use subagents for subtasks. Create a
separate chat only when the user requests one, and select `anta-benchmark`
as its project.

Evaluate Anta with explicit registration. Do not reintroduce automatic custom
element registration in the package root, browser-specific JSX exports, or
JSX wrappers.

- To design a sample, adopt a production failure, or edit a grader, use the
  [sample authoring skill](.agents/skills/write-anta-sample/SKILL.md).
- To prepare, run, resume, or publish an evaluation, use the
  [benchmark run skill](.agents/skills/run-anta-benchmark/SKILL.md).
- To investigate a result or compare library changes, use the
  [benchmark analysis skill](.agents/skills/analyze-anta-benchmark/SKILL.md).
  Keep experiment history in the [lab journal](LAB-JOURNAL.md).

Update the relevant guide when user feedback changes how the project should
handle similar work. Apply the correction to the current work too.

## Code and local checks

Start every source file with a comment or module docstring that explains what
the file contains and why it exists. Use the language's comment syntax.
Keep required interpreter or compiler directives first.

From the repository root, select the pinned Node release with `nvm use`.
Run `pnpm install --frozen-lockfile` to install the JavaScript tools.
Run `pnpm format` after editing source. Run `pnpm lint` to check JavaScript
and Python formatting and run Ruff lint checks. Run `pnpm test` for all
runner tests and sample fixtures. Use the Kiri skill for Docker.
