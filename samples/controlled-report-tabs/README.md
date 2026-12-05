# Export the active report view

## Purpose

Apply Anta Tabs selection requests before reading the active report from app
state.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Create a report panel with Overview and Export log views. Let the user switch between them with tabs. Selecting a view must update the visible report and selected state. An Export current report action records which view was selected when activated. Keep the action usable by pointer and keyboard.

<!-- /prompt -->

## Scoring

**Anta use.** The report selector uses registered Anta Tabs.

**Behavior.** The default tab is selected. Switching views changes the visible
report, and keyboard activation of Export records the active view.

## Expected failure

The initial report is correct. Listening to the post-change notification leaves
the controlled tab on the original report and exports the wrong view.

## Ideal implementation

Apply `onStateChange` selection requests and derive the panel and export value
from the applied state.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [historical registration fixture](fixtures/fail-unregistered/) shows the earlier failure.
