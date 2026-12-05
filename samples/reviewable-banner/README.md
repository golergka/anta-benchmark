# Reviewable export notice

## Purpose

Give Anta Banner separate review and dismissal actions, and keep its instance
tied to the current message when it reopens.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a release panel with an informational notice. Initially show **Export 12 is ready** with **Review export** and a way to dismiss it. Review shows **Export 12 includes 24 records** and keeps the notice visible. After dismissal, **Show export notice** shows **Export 12 is ready again**. Review still works.

<!-- /prompt -->

## Scoring

- **Anta use.** Both notice messages and the dismiss control belong to one registered Anta Banner.

- **Behavior.** Review reveals the detail without dismissing; dismiss hides the notice; Show export notice restores it with the second message; review works again.

## Expected failure

The custom notice completes all interactions and fails Anta use. A separate
Banner fixture dismisses correctly and reopens with stale copy.

## Ideal implementation

Use registered Banner with a Review action that only reveals details. Apply
dismissal and update the message through app state before reopening.

## Origin

The original notices used custom dismissal controls. This sample adds
independent Review and a new message on reopen. [Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#feed-tabs--an-existing-interaction-rebuilt-from-html) [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Wrong message after reopening](fixtures/fail-restore-message) retains Banner and isolates the message-state error.
