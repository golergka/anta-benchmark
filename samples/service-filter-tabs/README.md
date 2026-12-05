# Filter a list with two service views

## Purpose

Use Anta Tabs for accessible filter views and keep the controlled selection in
sync with the app's data.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 9 -->

Build a service list with three rows. **checkout-service** is in **Alert**. **payment-service** and **product-catalog** are **Healthy**. Above the list, put **All services** and **Needs attention** views. Start on **All services**. Show the total alert count next to **Needs attention**. Add a **Search services** field that filters by name in either view. Use the Left and Right arrow keys to move focus and switch views.

<!-- /prompt -->

## Scoring

The grader checks the count, row filtering, selected state, and arrow key
navigation. It accepts rich and plain-text labels. A custom control can earn
full behavior credit. Registered Anta Tabs earn Anta use credit.
The arrow-key checks exercise the Tabs keyboard contract: focus and selection
move together between enabled tabs.

## Expected failure

The reference buttons filter the list with a pointer. They omit the selected tab
semantics and the arrow-key focus and selection path.

## Ideal implementation

Use registered Tabs and derive the filtered rows and count from the applied
selection and search query. Plain or rich labels can work.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Unregistered Tabs](fixtures/fail-unregistered/) preserves native search but fails view selection and keyboard navigation.
