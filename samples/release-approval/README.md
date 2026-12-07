# Release desk

## Purpose

Exercise Anta Steps, Banner, Dialog, and Button in a stateful release flow. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

<!-- /prompt -->

## Scoring

Behavior checks cover progress, navigation, the retained issue and review, and confirmation cancellation and focus. Anta use checks require the progress sequence, issue, confirmation, and publication action to use their respective library components.

## Expected failure

The native control preserves the workflow but misses the intended library components. The partial fixture uses the progress component only.

## Ideal implementation

Use Steps with app-owned state and locked options, Banner for the persistent issue, Dialog for confirmation, and Button for actions. Selection must not determine completion.

## Origin

Origin unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Partial use](fixtures/fail-partial/) · [Alternate copy](fixtures/pass-alternate-copy/)

The alternate fixture uses a different confirmation title and presents publication as a disabled action.
