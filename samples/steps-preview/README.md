# Setup phase preview

## Purpose

Apply Anta Tabs' selection request when a setup preview shares the app-owned
active phase.

**Starter app.** The supplied code already uses Anta `Steps`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Keep the selected setup phase and the preview in sync. Selecting another phase should update the preview immediately.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts at details.
- Review updates preview.
- Finish updates preview.

**Anta use.** The grader requires an Anta Tabs strip for the steps.

## Expected failure

The reference uses the post-change callback to drive controlled selection.
Details starts correctly, but Review and Finish leave the selector and preview
stuck.

## Ideal implementation

Apply `onStateChange` requests and derive the preview from the applied phase. An
uncontrolled selector can also pass if the preview follows its applied value.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#state-and-component-choice)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
