# Submit default and changed invoice terms

## Purpose

Make Anta Select both interactive and form-associated so an untouched default
and an edited choice can each submit.

**Starter app.** The supplied code already uses Anta `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 20 -->

Add an **Invoice terms** selector to the existing invoice form. Offer **Net 30** (`net30`) by default and **Net 60** (`net60`). **Submit invoice** must show the selected terms value in the receipt, including when the default is unchanged.

<!-- /prompt -->

## Scoring

**Behavior**

- Untouched Net 30 submits net30.
- Changed Net 60 submits net60.

**Anta use.** The grader requires a registered Anta Menu for the invoice terms picker.

## Expected failure

Net 30 can submit in the reference. The unregistered popup prevents choosing Net
60.

## Ideal implementation

Register the Menu used by Select. Give Select a form name and a default, then
read its current value through FormData.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native select fixture](fixtures/fail-native-use/) exercises both submissions without Anta and receives full
behavior credit.
