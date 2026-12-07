# Archive with per-record Undo

## Purpose

Update rows inside one Anta notification without dismissing its shared entry
before the last Undo.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Archive action on a records page

<!-- prompt: 20 -->

Add **Archive selected** to the records page. Show one persistent notification for **Alpha report** and **Beta report**, with an Undo action for each record. Undo removes only its own record from the notification. Close the notification when both records have been undone.

<!-- /prompt -->

### Named per-record Undo

<!-- prompt: 21 -->

Build a records page with **Archive selected**. Show one persistent notification for **Alpha report** and **Beta report**, with accessible button names **Undo Alpha** and **Undo Beta**. Undo removes only its own record from the notification. Close the notification when both records have been undone.

<!-- /prompt -->

## Scoring

**Anta use.** A registered Anta Toaster hosts the archive notification.

**Behavior.** The app starts one durable notice with two rows. Undo on Alpha
leaves Beta and its action. Undo on Beta closes the notice. Context 20 accepts an Undo button in each record. Context 21 requires the named buttons.

## Expected failure

The notification opens with both records. The first Undo closes the entire
entry, removing the second record and its action.

## Ideal implementation

Track the remaining rows independently of the toast entry. Remove only the
chosen row and dismiss the entry after the last removal.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Unresolved stylesheets](fixtures/fail-styles/) · [Reference pass](fixtures/pass/)

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.

[Separate notices](fixtures/fail-split-notices/) places the two records in different status entries under one live region.
[Replacement notice](fixtures/fail-replaced-notice/) leaves the replacement visible after the last Undo.
