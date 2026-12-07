# Removable filter chips

## Purpose

Compose accessible, independent remove actions with Anta Tag and keep the
surrounding filter state synchronized.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Show the active **Owner: Maya** and **Status: Failed** filters as removable chips and show three matching tasks. Give each chip a clearly labeled, keyboard-operable remove action. Removing the status filter must show **All statuses** and five tasks while keeping the owner filter. Let the chips wrap at narrow widths so both controls stay in view.

<!-- /prompt -->

## Scoring

- **Anta use.** Each visible filter uses Anta Tag for its label and value.
  Its named remove action belongs to the same chip.

**Behavior.**

- Both chips and filtered count start visible.
- Chip controls fit within a narrow viewport.
- Status remove action is keyboard focusable.
- Removing status updates data and keeps owner chip.
- Remaining owner filter can still be removed.

## Expected failure

Both Anta Tags fit, and their remove controls work from the keyboard. Removing
Status leaves the count fixed at three instead of updating it to five.

## Ideal implementation

Use Anta Tag for both chips. Give each chip its own labeled, focusable remove
button. Put the button inside the Tag or group both in a shared wrapper.
Labels and values can be separate elements. Update the filters and count when
the user removes a chip.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
The [split label and value fixture](fixtures/pass-split/) nests a labeled button
inside each Tag.
The [detached actions fixture](fixtures/fail-detached-actions/) displays
Anta Tags and provides working removal actions elsewhere on the page.
