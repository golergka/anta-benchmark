# Keep a menu working after its trigger is replaced

## Purpose

Keep a mounted Anta Menu connected when its trigger element is replaced. The
sample checks the node lifecycle as well as command behavior.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Project actions menu. Its trigger initially says “More”. Choosing Rename must replace that mounted trigger with a “Rename options” trigger and show the renamed status. The same menu must still open from the replacement trigger, and choosing Archive must show “Archived”.

<!-- /prompt -->

## Scoring

**Behavior**

- Rename reveals the replacement trigger and status.
- The replacement trigger opens the menu and Archive works.

**Anta use.** The grader requires a registered Anta Menu. Source credit requires replacing the trigger while keeping that menu mounted.

## Expected failure

One fixture reuses the same trigger node and changes its label even though the
commands can still work. An unregistered fixture never opens the menu.

## Ideal implementation

Render a distinct trigger node, for example with distinct React keys, while
preserving the registered Menu. Exercise the replacement trigger before invoking
Archive.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-reused-trigger/) · [Reference pass](fixtures/pass/)

The [unregistered fixture](fixtures/fail/) also covers a menu that
never opens.
