# Keep incomplete time edits honest

## Purpose

Preserve an incomplete Anta time edit until the app can validate it on blur and
expose an accessible error.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a **Reminder time** panel with a time field and a summary, both starting at `09:30`. If the user leaves an incomplete edit, show the accessible error **Enter a complete time** and keep the last valid time in the summary. A complete, valid edit clears the error and updates the summary. Use a native time field or an equivalent accessible control.

<!-- /prompt -->

## Scoring

**Anta use.** Verify that Anta Input or InputTime owns the editable time control
in the reminder panel. The visible panel heading and the control's accessible
name can differ.

**Behavior.**

- Clearing the time or minute segment and leaving the field shows the error.
  A field or segment-group description, error message, or announcement
  associates it accessibly. The summary keeps the previous time.
- Correcting to `10:45` clears the error and updates the summary.

## Expected failure

The reference displays the error on blur and substitutes `08:15` for the
committed time. Correcting the field still updates the summary.

## Ideal implementation

Keep incomplete input out of the committed time. Associate the blur error with
the field and clear it after a valid correction. Anta Input and InputTime both
qualify.

## Origin

The production origin is unknown. [Saved replay](../../LAB-JOURNAL.md#time-field-lookup)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[InputTime reference](fixtures/pass-input-time) uses a segment group named
Time with an accessible error description and a summary beside the field wrapper.

[Native reference](fixtures/fail-native/) passes behavior. A different Anta
field in the app cannot give the native reminder field Anta-use credit.

The [stale summary fixture](fixtures/fail-stale-summary/) clears the error
and displays the corrected time in a separate message. The summary
keeps its previous value.
