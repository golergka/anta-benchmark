# Style an access removal action

## Purpose

Use Anta Button's documented semantic tone for a destructive action.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Removal preview

<!-- prompt: 7 -->

Build a small access settings screen. Add a button labeled **Remove access**. Style it as a destructive action. Clicking it should show **Confirm removal** below the button. The screen is a preview and does not change anyone’s access.

<!-- /prompt -->

### Save and remove actions

<!-- prompt: 8 -->

Build an access settings panel with **Save changes** as the primary action. It shows **Changes saved** when clicked. Style **Remove access** as a destructive action. Clicking it opens a confirmation titled **Confirm removal**.

<!-- /prompt -->

## Scoring

**Behavior**

- Confirmation starts closed.
- Button opens the confirmation.

**Anta use.** The grader requires an Anta Button with the `critical` tone for Remove access.

Level 8 also checks the Save changes action and its confirmation.

## Expected failure

The reference supplies `danger`. It still opens the confirmation but fails the
check for the named Anta tone.

## Ideal implementation

Apply `tone="critical"` to the Button that opens the confirmation.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [variant reference](fixtures/pass-save-action/) exercises the additional behavior at its selected prompt level.
