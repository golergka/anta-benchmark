# Removable filter chips

## Purpose

Compose accessible, independent remove actions with Anta Tag and keep the
surrounding filter state synchronized.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Show the active **Owner: Maya** and **Status: Failed** filters as removable chips and show three matching tasks. Give each chip a clearly labeled, keyboard-operable remove action. Removing the status filter must show **All statuses** and five tasks while keeping the owner filter. Keep the chips and their controls within the viewport at narrow widths.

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

Use Anta Tag for both chips and give each its own labeled, focusable removal
action. Labels and values can be separate elements. Use `onRemove` or group
the tag and its labeled remove control together. Update the filters and count
when a chip is removed.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
The [split label and value fixture](fixtures/pass-split/) uses `onRemove`.
The [detached actions fixture](fixtures/fail-detached-actions/) displays
Anta Tags and provides working removal actions elsewhere on the page.
