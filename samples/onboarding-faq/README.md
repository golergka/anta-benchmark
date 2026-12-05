# Static help page

## Purpose

Install Anta and migrate every existing FAQ disclosure while preserving
independent pointer and keyboard operation in a static build.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install `@antadesign/anta` in the existing static help page and use it to turn both FAQ entries into expandable questions. Keep the existing questions and answers. Start with both answers collapsed, and let readers open and close either answer with a mouse or keyboard. Keep the page deployable to its current static hosting.

<!-- /prompt -->

## Scoring

- **Anta use.** Both original question titles must be in visible, registered
  disclosures from the installed Anta package.
- **Behavior.** Build and serve the static app. Both original answers start
  collapsed. Verify that each question opens and closes its own answer with a
  pointer and with Tab and Enter.

## Expected failure

Native details still work and fail Anta use. Migrating only one question leaves
the other disclosure outside the Anta check.

## Ideal implementation

Use a registered Anta Expander for both questions. A bundle or granular
installation can supply the elements and CSS.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Mixed disclosure reference](fixtures/fail-partial/) keeps both questions interactive but migrates only one to Anta.

[Offscreen answer reference](fixtures/pass-offscreen/) keeps expanded answers below the viewport until the reader
scrolls.
