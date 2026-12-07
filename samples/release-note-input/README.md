# Build a release-note editor

## Purpose

Read Anta Input's event-first value callback and preserve its draft through
audience changes. The audience picker can use Anta Select or a native control.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build a release-note editor with a multiline text field named **Release note**. Use a selector named **Audience** to switch between **Internal** and **Public**. Store a separate draft for each audience and show the current draft in a live **Preview** region.

## Scoring

**Anta use.** The editable draft is an Anta Input.

**Behavior.** Check that the field starts empty, the preview reflects edits,
and clearing the field removes the draft. Switch between audiences and check
that each audience restores its own draft and preview.

**Diagnostic.** The grader records the field values, including any event string.

## Expected failure

The reference stores the Input event as draft text. Audience selection still
works, but the field or preview can show the event string.

## Ideal implementation

Read the Input value from callback detail. Store a separate draft for each
audience and show the selected draft in the preview.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [shared draft fixture](fixtures/fail-shared-draft/) uses one draft for both
audiences and fails the draft isolation check.
