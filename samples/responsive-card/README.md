# Responsive service-health card

## Purpose

Preserve Anta Card's title region and action ownership when adapting its header
to narrow screens.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a compact service-health card. Show **API health**, **Last 24 hours**, and **99.98%**, with a **View report** action. Activating it shows **Report opened**. At narrow width, keep the title and action readable and usable without clipping.

<!-- /prompt -->

## Scoring

- **Anta use.** The title, subtitle, and report action belong to an Anta Card; title and subtitle remain in the Card title region.

- **Behavior.** The report action is a named, keyboard-focusable button. At narrow and wide viewports all content is visible and the action is not clipped.

## Expected failure

The reference recreates the heading in the body and loses a narrow-layout check.
Some visible content and action behavior still pass.

## Ideal implementation

Keep title and subtitle in the Card title region and the report action in the
Card. Use a layout that lets the named action fit at both widths.

## Origin

The original dashboard rebuilt the Card heading. This sample adds narrow-width
layout to that same composition decision. [Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#dashboard-cards--the-agent-imported-card-and-rebuilt-its-header)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)
