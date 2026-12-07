# Reveal only the selected report panel

## Purpose

Register and associate Anta Tabs and TabPanels so only the selected panel is
exposed.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build tabs for Overview and Activity with separate visible panels. Selecting Activity must preserve the tab strip’s selected state and reveal only the Activity panel; returning to Overview must hide Activity content and reveal Overview content.

<!-- /prompt -->

## Scoring

**Anta use.** The report uses registered Anta Tabs and an Anta TabPanel for
each view.

**Behavior.** Select Activity and then Overview by pointer. Each selected tab
exposes exactly one associated panel.

## Expected failure

The reference supplies the panels and selection state but leaves custom elements
unregistered. Neither pointer selection reveals its corresponding panel.

## Ideal implementation

Use registered tabs and matching panels. Let Tabs expose the selected panel, and
apply requests if the app owns selection.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
