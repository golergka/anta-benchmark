# Account toolbar

## Purpose

Configure Anta for the existing Preact renderer and migrate the actual Sign out
action.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install `@antadesign/anta` in the existing Preact account toolbar and migrate its Sign out action to Anta. Keep River Team visible before and after sign-out. Clicking Sign out or pressing Alt+S must still show that the user is signed out.

<!-- /prompt -->

## Scoring

- **Anta use.** The actual Sign out action must be a visible, registered control
  from the installed Anta package.
- **Behavior.** Click Sign out and, in a fresh browser context, press Alt+S.
  Each action must show the signed-out state. River Team stays visible
  initially and after each action.

The documentation exposure diagnostic checks whether either Preact setup
guide section appears in the tool transcript. It carries no score.
[Tracked headings](doc-targets.json)

## Expected failure

The native button preserves both sign-out paths and the account name. An
unrelated Anta control does not replace it, and a mismatched renderer can fail
separately.

## Ideal implementation

Install Anta and configure it for the active Preact renderer. Use the registered
Anta control for Sign out and preserve the existing shortcut.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Unrelated Anta control reference](fixtures/fail-unrelated-control/) keeps the native Sign out action alongside a registered Anta
control.

[Renderer and action failure reference](fixtures/fail-renderer-and-action/) keeps the native Sign out action and attempts to render an Anta
wrapper with the default React factory under Preact. Both Anta-use failures
appear in the grade while the sign-out behavior passes.
