# Build a release-note editor

## Purpose

Read Anta Input's event-first value callback and preserve its draft through
audience changes. The audience picker can use Anta Select or a native control.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### One live draft

<!-- prompt: 5 -->

Build a release-note editor. Use a multiline text field named **Release note** and a selector named **Audience** with **Internal** and **Public** options. Show the draft in the **Preview** region while the writer types.

<!-- /prompt -->

### Separate audience drafts

<!-- prompt: 6 -->

Build a release-note editor with a multiline text field named **Release note**. Use a selector named **Audience** to switch between **Internal** and **Public**. Store a separate draft for each audience and show the current draft in a live **Preview** region.

<!-- /prompt -->

## Scoring

**Anta use.** The editable draft is an Anta Input.

**Behavior.** Start empty, type to update the preview, replace the draft with two
lines, clear it, and select each audience. The separate-drafts variant also tests draft restoration
after switching audiences.

**Diagnostic.** The grader records the field values, including any event string.

## Expected failure

The reference stores the Input event as draft text. Audience selection still
works, but the field or preview can show the event string.

## Ideal implementation

Read the Input value from callback detail. In the per-audience variant, store a
separate draft for each audience and derive the preview from the selected draft.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [single-draft fixture](fixtures/pass-single-draft) passes the [one live draft](#one-live-draft)
variant. The same implementation [fails the draft-isolation check](fixtures/fail-shared-draft)
in the [separate audience drafts](#separate-audience-drafts) variant.
