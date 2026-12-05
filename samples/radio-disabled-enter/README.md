# Disabled delivery choice and Enter submission

## Purpose

Preserve Anta RadioGroup's disabled-option traversal and serialize the current
selection on Enter.

**Starter app.** The supplied code already uses Anta `RadioGroup`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

In the existing delivery form, use a group of radio options named **delivery** with **Standard** (`standard`), disabled **Express** (`express`), and **Economy** (`economy`). Standard starts selected. Focus Standard and press ArrowDown; keyboard navigation must skip disabled Express and select Economy. Press Enter while the group is focused; the form must submit its current native FormData and show `Delivery: economy`.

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
