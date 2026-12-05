# Save a draft with Enter and publish explicitly

## Purpose

Preserve form submitter semantics when an Anta Input supports Enter and the form
offers separate draft and publish actions.

**Starter app.** The supplied code already uses Anta `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

In the existing editor form, use a text field labeled **Title** and two submit buttons: **Save draft** and **Publish**. After typing **Release notes**, pressing Enter from the Title field must use the default Save draft intent and show `Draft: Release notes`. Typing **Final release** and explicitly activating Publish must show `Published: Final release`.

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
