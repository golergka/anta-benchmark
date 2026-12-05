# Reselect the active report tab

## Purpose

Handle activation of an already-selected Anta Tab when the app assigns a second
action to reselecting it.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a two-view report page from an empty React app. Start with Summary selected and a detached panel titled **Detached report detail** visible beside the switcher. The switcher has Summary and Details tabs. Selecting Details shows a **Details** heading and keeps the detached panel visible. Selecting the already-active Details tab returns to the report overview and hides the detached panel. Keep selected state and headings accurate.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Tabs for the report views.

**Behavior.**

- Summary starts selected with detached detail visible.
- Selecting Details updates the selected panel.
- Reselecting Details returns to overview and hides detached detail.

## Expected failure

The first Details selection works. Reselecting Details leaves the detached view
open because a repeat activation produces no new value change.

## Ideal implementation

Use Tabs for selection and handle repeat activation independently. The reference
observes tab activation and resets the detached detail when the tab is already
active.

## Origin

This sample adapts the observed distinction between a tab selection change and
repeat activation of the selected tab.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
