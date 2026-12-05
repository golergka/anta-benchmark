# Copy formatted release notes

## Purpose

Use Anta Copy's source lookup to capture the formatted release note while
excluding neighboring toolbar controls.

**Starter app.** The supplied code already uses Anta `ButtonCopy`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a “Copy release” control to the toolbar. It should copy the release heading and notes with their formatting so they can be pasted into a rich-text editor.

<!-- /prompt -->

## Scoring

**Behavior**

- Existing copy format control remains.
- Copies release text.
- Preserves formatting.

**Anta use.** The grader requires a registered Anta Copy element inside the copy action.

## Expected failure

The reference supplies a selector that the copy control cannot resolve from
outside the source. The original format control remains and the clipboard checks
fail.

## Ideal implementation

Put ButtonCopy under the article marked `data-copy-source` and target the exact
release content with `copyNode`. Equivalent source scoping also qualifies.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [extra-content fixture](fixtures/fail-extra/) copies the other toolbar control.
