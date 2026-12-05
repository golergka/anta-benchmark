# Keep a label action separate from a disclosure

## Purpose

Compose an Anta Expander heading with an independent action that must leave
expansion state unchanged.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Show an order with **Shipping details** expanded. The detail is **Ground shipping**. Add a separate **Prepare label** action that shows **Label ready for order 581**.

Make the disclosure open and close from its heading. The label action must work by pointer and keyboard while the disclosure is open or closed. It must keep the disclosure in its current state.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Expander for the shipping details.

The grader checks both disclosure states and the label confirmation. Native
and custom accessible disclosures can earn behavior credit. Anta use credit
requires an Anta Expander.

## Expected failure

The disclosure opens and closes on its own. The label action also reaches the
toggle and changes the current expansion state.

## Ideal implementation

Place the label action in Expander's `actions` region, or keep it outside the
Expander's activation target through equivalent composition.

## Origin

This sample adapts an observed distinction between a primary action and a
separate action beside it. [Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4ee/benchmarks/anta-agent-findings.md#patterns-of-error)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
