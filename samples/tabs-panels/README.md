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

**Anta use.** The Overview and Activity controls belong to the same registered
Anta Tabs strip. Each revealed panel is associated with the corresponding tab
through Anta's panel pairing or an explicit accessible relationship.

**Behavior.** Select Activity and then Overview by pointer. Each selected tab
exposes exactly one associated panel.

## Expected failure

The reference supplies the panels and selection state but leaves custom elements
unregistered. Neither pointer selection reveals its corresponding panel.

## Ideal implementation

Use registered tabs and matching sibling Anta panels. Apply selection requests
if the app owns selection. With a separate panel layout, render the selected
panel from the same selection and associate it with its tab using
`aria-controls` or `aria-labelledby`.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [split layout](fixtures/pass-aria-panels/) uses both supported ARIA
relationships. The [native strip fixture](fixtures/fail-native-strip/) switches
report panels while a separate Anta strip is present. The
[unrelated panels fixture](fixtures/fail-unrelated-panels/) shows panels with
matching values that belong to a different strip.
