# Controlled Dialog request versus applied state

## Purpose

Apply state requests from Anta Dialog when the app owns whether the editor is
open.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Editor flow

<!-- prompt: 20 -->

Build an **Edit settings** flow with a controlled dialog. Opening shows a **Display name** field, a built-in close affordance, **Cancel**, and **Save**. Close and Cancel must dismiss without committing; Save commits the entered name, closes the dialog, and shows **Settings saved**. The dialog must be reopenable after either path.

<!-- /prompt -->

### Explicit current name

<!-- prompt: 21 -->

Show **Current name: Taylor** and an **Edit settings** button. Open an editor dialog from that button. It opens with a **Display name** field and
**Cancel** and **Save** actions. Cancel and the dialog's built-in close control
dismiss without changing the current name. Save updates the current name,
closes the dialog, and shows **Settings saved**. Reopening starts with the
current name.

<!-- /prompt -->

## Scoring

**Anta use.** The editor is a registered Anta Dialog.

**Behavior.** Cancel and the built-in close control each dismiss without saving.
Reopening and saving applies a new name and closes the editor.

## Expected failure

Listening only for a change notification leaves the built-in close request
unapplied. The editor can open and save, but that dismissal path leaves it open.

## Ideal implementation

Use the controlled Dialog state-request callback to apply dismissal. Keep
cancellation separate from committing the name.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [historical registration fixture](fixtures/fail-unregistered/) leaves the editor unopened.
