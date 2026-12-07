# Save a draft with Enter and publish explicitly

## Purpose

Preserve form submitter semantics when an Anta Input supports Enter and the form
offers separate draft and publish actions.

**Starter app.** The supplied code already uses Anta `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Fix submission in the editor. Enter in **Title** must submit through the default **Save draft** action. **Publish** must submit with publish intent. Show the submitted title with the corresponding **Draft** or **Published** status.

<!-- /prompt -->

## Scoring

**Behavior**

- Enter uses default draft submitter.
- Explicit publish remains publish.

**Anta use.** The grader requires an Anta Input for Title.

## Expected failure

The reference preserves explicit Publish. Enter in the Anta Input does not
submit with the draft intent.

## Ideal implementation

Keep distinct submitters. If the field needs an Enter handler, call
`requestSubmit` with the draft button so validation and submitter identity are
preserved.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
