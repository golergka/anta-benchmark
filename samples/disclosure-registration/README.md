# Open and collapse two FAQ answers

## Purpose

Register Anta Expander before relying on its pointer and keyboard requests or
controlling its expanded state.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build two FAQ disclosures: **How billing works** and **How exports work**. Each opens and closes with pointer, Enter, and Space. Add a separate **Collapse all** action that closes both disclosures.

<!-- /prompt -->

## Scoring

**Anta use.** Both answers use registered Anta Expanders.

**Behavior.** Pointer input opens and closes one disclosure. Keyboard input
opens the other with the right expanded state. Collapse all closes both.

## Expected failure

The JSX wrappers render without registered expanders. The questions fail to
open, and the end-to-end collapse path cannot complete.

## Ideal implementation

Use a registered Expander for each question. Apply each expansion request and
use the shared Collapse all action to clear both states.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
