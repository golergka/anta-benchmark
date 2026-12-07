# Keep a menu working after its trigger is replaced

## Purpose

Keep a mounted Anta Menu connected when its trigger element is replaced. The
sample checks the node lifecycle as well as command behavior.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a project actions menu opened by **More**. **Rename** shows **Renamed** and replaces the **More** button with a newly mounted **Rename options** button. Keep the menu mounted and usable from the replacement button. **Archive** shows **Archived**.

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
