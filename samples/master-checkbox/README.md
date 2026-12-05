# Toggle enabled rows with a mixed master checkbox

## Purpose

Express mixed state through Anta Checkbox and limit the master action to enabled
children.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Start from a permissions panel headed **Notification channels**. It has three rows: **Email** is enabled and selected, **SMS** is enabled and clear, and **Pager** is disabled and selected because it is fixed by policy. Add a master checkbox labeled **Select all enabled**. It must show a mixed state initially, select both enabled rows when toggled on, then clear both enabled rows when toggled again. Pager must remain disabled and selected throughout.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Checkbox for the master and channel controls.

**Behavior.**

- Mixed initial state.
- Selects enabled rows only.
- Clears enabled rows and keeps disabled row.

## Expected failure

The reference can turn enabled rows on and off. It omits the mixed state when
the enabled rows differ.

## Ideal implementation

Set the master Checkbox's `indeterminate` state from the enabled rows. Leave
disabled rows out of both bulk actions.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
