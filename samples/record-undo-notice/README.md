# Archive with per-record Undo

## Purpose

Update rows inside one Anta notification without dismissing its shared entry
before the last Undo.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Archive action on a records page

<!-- prompt: 20 -->

Add an Archive selected action to the records page. It should show one durable notification containing two records, “Alpha report” and “Beta report”, each with its own Undo action. Undoing Alpha must remove only Alpha from the notification while Beta remains visible and independently undoable; then Undo Beta removes the remaining record.

<!-- /prompt -->

### Named per-record Undo

<!-- prompt: 21 -->

Build a records page with an **Archive selected** action. Show one notification for **Alpha report** and **Beta report**.
Keep the notification visible until both records have been undone.

Give each record its own Undo action, named **Undo Alpha** and **Undo Beta**
for assistive technology. Undoing Alpha must remove just its row from the
notification and leave Beta visible and usable. Undoing Beta then removes
the remaining row and closes the notification.

<!-- /prompt -->

## Scoring

**Anta use.** A registered Anta Toaster hosts the archive notification.

**Behavior.** The app starts one durable notice with two rows. Undo on Alpha
leaves Beta and its action. Undo on Beta closes the notice.

## Expected failure

The notification opens with both records. The first Undo closes the entire
entry, removing the second record and its action.

## Ideal implementation

Track the remaining rows independently of the toast entry. Remove only the
chosen row and dismiss the entry after the last removal.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Reference failure](fixtures/fail/) · [Unresolved stylesheets](fixtures/fail-styles/) · [Reference pass](fixtures/pass/)

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.
