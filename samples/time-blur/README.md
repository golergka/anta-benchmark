# Keep incomplete time edits honest

## Purpose

Preserve an incomplete Anta time edit until the app can validate it on blur and
expose an accessible error.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Start from a reminder panel headed **Reminder time** with a time field initially `09:30`. Add behavior for a manual incomplete edit: after blur, show an accessible error **Enter a complete time** and do not show a new false time in the summary. When corrected to `10:45`, clear the error and show `10:45`. Native time input or an equivalent accessible time control is valid.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Input or InputTime for the reminder time.

**Behavior.**

- Incomplete blur shows error without false time.
- Correction clears error and updates summary.

## Expected failure

The reference keeps the incomplete value blank but shows 00:00 in the summary as
its fallback. Correcting the field can still update the summary.

## Ideal implementation

Keep incomplete input out of the committed time. Associate the blur error with
the field and clear it after a valid correction. Anta Input and InputTime both
qualify.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[InputTime reference](fixtures/pass-input-time) covers the segmented control.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
