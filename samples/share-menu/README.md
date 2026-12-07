# Share a document

## Purpose

Exercise grouped Anta menus and the copy row's feedback and open-state contract. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build a document page with a Share button. Its menu has a Sharing group containing Invite and Copy link, followed by a separate Access group containing Permissions. Arrow keys must move through the actions across groups. Copy link copies the current page URL, confirms success, and leaves the menu open so the confirmation is visible.

<!-- /prompt -->

## Scoring

Behavior checks keyboard traversal across the requested groups, the clipboard value, and confirmation that appears after copying while the same menu stays open. Anta use checks the trigger, menu, grouped rows, and separator. Copy is a composition of a menu item, so the rendered row is checked.

## Expected failure

The failure copies a fixed URL instead of the current page. The menu and feedback still work.

## Ideal implementation

Use MenuGroup, MenuSeparator, and MenuItemCopy with copyUrl. Equivalent raw Anta composition that implements the behavior is accepted.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Native menu with hidden Anta controls](fixtures/fail-unrelated-menu/) · [Misgrouped actions and stale confirmation](fixtures/fail-group-and-feedback/)
