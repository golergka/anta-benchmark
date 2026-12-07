# Put a button beside a card title

## Purpose

Compose a custom heading row inside Anta Card's public header while preserving
its separate subtitle region.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Make a compact metric card headed **Request volume**, with **Requests per second** underneath. Put an icon button named **Toggle details** to the right of the heading. It shows or hides **Peak: 4.18k**, initially hidden.

<!-- /prompt -->

### Request-volume chart

<!-- prompt: 1 -->

Build a request-volume chart card with the heading **Request volume** and subtitle **Requests per second**. Put an icon button named **Toggle details** to the right of the heading. It shows or hides **Peak: 4.18k**, initially hidden.

<!-- /prompt -->

### Chart and toggle

<!-- prompt: 10, 11 -->

Build a card for a request-volume chart. Show **Request volume** with **Requests per second** underneath. Put an icon button named **Toggle details** to the right of the heading. The button shows or hides **Peak: 4.18k**. Start with the details hidden.

<!-- /prompt -->

## Scoring

- **Anta use.** Find the visible **Request volume** and the **Toggle details** button. Check that both belong to the header of the same Anta Card. Check that **Requests per second** is a separate part of its title region. Accept a custom title row and any button implementation.

- **Behavior.** Check that the icon-only button sits to the right of **Request volume** on the same row. Check that **Requests per second** sits below the title row. Check that **Peak: 4.18k** starts hidden. Click **Toggle details** and check that **Peak: 4.18k** appears. Click it again and check that **Peak: 4.18k** disappears.

The chart variants also check for a request-volume chart below the subtitle.

## Expected failure

Putting the full heading and action in the Card body preserves layout and
toggling in the reference. It bypasses the header region.

## Ideal implementation

Pass the title and named action as a row through `header`. Pass the subtitle
separately and keep the toggled detail in the body.

## Origin

An [Anta Design Exploration dashboard card](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/apps/datadog/src/main.tsx#L334-L389) placed a custom heading and an overflow button in the Card
body. The pinned [component analysis](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#dashboard-cards--the-agent-imported-card-and-rebuilt-its-header) describes the intended Card-region
composition.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Animated details](fixtures/fail-animated-details) tests behavior credit when the details panel takes time to
close.

The [variant reference](fixtures/pass-chart-action/) exercises the additional behavior at its selected prompt level. The [blank chart fixture](fixtures/fail-blank-chart/) leaves the chart area empty.
