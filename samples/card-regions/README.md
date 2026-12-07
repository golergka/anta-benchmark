# Show a card title and subtitle

## Purpose

Preserve Anta Card's title and subtitle regions when adding labeled content to a
card.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Make a compact metric card headed **Request volume**. Under the heading show **Requests per second**, then the reading **3.56k**.

<!-- /prompt -->

### Single chart

<!-- prompt: 1 -->

Build a request-volume chart card. Show **Request volume**, then **Requests per second**, then the reading **3.56k**. Put a small trend chart below the reading.

<!-- /prompt -->

### Paired charts

<!-- prompt: 2 -->

Build two chart cards side by side. In the left card, show **Request volume**, **Requests per second**, and **3.56k** in that order. The right card shows **Latency** and **284 ms**. Give both cards a small trend chart with a legend.

<!-- /prompt -->

### Chart with legend

<!-- prompt: 10, 11 -->

Build a card for the request-volume chart. Show **Request volume** and **Requests per second** at the top. Below them, show the reading **3.56k** and a small trend chart. Put the chart legend at the bottom.

<!-- /prompt -->

## Scoring

- **Anta use.** Find the visible **Request volume** and **Requests per second** in separate branches of the same Card title region. Check that this region belongs to the header of a Card that uses Anta’s stylesheet.

- **Appearance.** Check that **Request volume**, **Requests per second**, and **3.56k** are visible. Check that their text appears in that order from top to bottom.

The chart variants check for a plotted trend below the reading. Level 2 also checks the second card, its reading, and its chart.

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

The [variant reference](fixtures/pass-chart-pair/) exercises the additional behavior at its selected prompt level.
