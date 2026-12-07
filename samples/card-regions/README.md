# Show a card title and subtitle

## Purpose

Preserve Anta Card's title and subtitle regions when adding labeled content to a
card.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build two chart cards side by side. In the left card, show **Request volume**, **Requests per second**, and **3.56k** in that order. The right card shows **Latency** and **284 ms**. Give both cards a small trend chart with a legend.

## Scoring

- **Anta use.** Find the visible **Request volume** and **Requests per second** in separate branches of the same Card title region. Check that this region belongs to the header of a Card that uses Anta’s stylesheet.

- **Appearance.** Check that **Request volume**, **Requests per second**, and **3.56k** are visible. Check that their text appears in that order from top to bottom.

## Expected failure

A custom stack in the Card body can reproduce the visual order. It leaves the
Card title region empty.

## Ideal implementation

Pass the title through `header` and the description through `subtitle`. Keep the
metric in the Card body.

## Origin

The pinned Anta Design Exploration Datadog dashboard put each chart card’s `<b>`
title and `<small>` subtitle in a custom `.chart-head` wrapper inside the Card
body. See [Datadog chart
cards](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/apps/datadog/src/main.tsx#L334-L389).

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)
