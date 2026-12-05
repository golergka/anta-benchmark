# Adaptive activity toolbar

## Purpose

Use Anta Button for the toolbar actions and leave responsive layout to CSS. The
sample also detects spacer markup that substitutes for layout rules.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build an activity toolbar with **Filter** on the left and **Refresh** plus **Export** on the right. Keep the groups distinct on wide screens. Let actions wrap without clipping on narrow screens. Refresh shows **Updated just now**. Export shows **Export started**.

<!-- /prompt -->

## Scoring

**Anta use.** Filter, Refresh, and Export use registered Anta Buttons.

**Behavior.** All three controls are visible, Refresh and Export update the
status, and the toolbar fits at 280 pixels.

**Source.** Empty rendered spacer elements fail this check.

## Expected failure

The reference uses native buttons and an empty spacer in a fixed-width toolbar.
Refresh and Export still update the status, but the toolbar overflows at narrow
width.

## Ideal implementation

Use Anta Buttons in a responsive flex or grid container. Use layout properties
for spacing and wrapping.

## Origin

The original editor used an empty flex element to push a toolbar control to the
edge. [Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#unnecessary-wrappers--where-ordinary-css-is-enough)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
