# Submit default and changed invoice terms

## Purpose

Make Anta Select both interactive and form-associated so an untouched default
and an edited choice can each submit.

**Starter app.** The supplied code already uses Anta `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 0, 20 -->

Use the existing invoice form with its customer field and receipt area. Add an **Invoice terms** selector with **Net 30** (`net30`) and **Net 60** (`net60`), starting on Net 30, plus **Submit invoice**. Submitting without changing the selection must show the serialized `net30` value. After changing to Net 60, submitting again must show `net60`.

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
