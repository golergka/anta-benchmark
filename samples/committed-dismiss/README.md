# Two-step Banner dismissal

## Purpose

Treat an Anta Banner dismissal request as input to a controlled workflow that
applies the request only after Save.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Show a dismissible **Draft saved locally** notice. Dismissing it requests closure, but it must remain visible until **Save preferences** is activated. Change an unrelated **Workspace name** field before saving; the notice must remain. After Save preferences, the notice closes and stays closed when the panel re-renders.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Banner for the draft notice.

**Behavior.**

- Dismiss is only a request.
- Unrelated change keeps notice.
- Save closes the requested notice.

## Expected failure

The reference applies the request immediately. The notice disappears before the
user commits, and unrelated changes cannot leave it visible.

## Ideal implementation

Record the dismiss request separately from Banner visibility. Keep the
controlled Banner visible until Save applies that request.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
