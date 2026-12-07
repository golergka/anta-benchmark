# Disabled delivery choice and Enter submission

## Purpose

Preserve Anta RadioGroup's disabled-option traversal and serialize the current
selection on Enter.

**Starter app.** The supplied code already uses Anta `RadioGroup`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Fix keyboard interaction in the delivery form. Arrow-key navigation must skip disabled choices. Enter from the radio group must submit the current selection through native FormData and show it in the delivery receipt.

<!-- /prompt -->

## Scoring

**Behavior**

- Standard starts selected.
- ArrowDown skips disabled Express.
- Enter submits current RadioGroup FormData.

**Anta use.** The grader requires an Anta RadioGroup for the delivery options.

## Expected failure

The reference shows Standard initially but leaves Express available to arrow
navigation. Enter then cannot submit the expected enabled choice.

## Ideal implementation

Mark Express disabled in the RadioGroup and submit through the form from the
focused selection. Read the delivery value from FormData.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
