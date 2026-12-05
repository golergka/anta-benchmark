# Submit language selections in order

## Purpose

Preserve repeated FormData entries from an Anta Select that supports multiple
choices.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a **Languages** multi-select to the existing profile form. Offer
English (`en`) and Spanish (`es`). Start with no language selected. On
**Submit**, show every language code from the submitted form in the order the
user selected it.

<!-- /prompt -->

## Scoring

**Behavior**

- The picker accepts two choices.
- The receipt shows both codes in selection order.

**Anta use.** The grader requires a registered Anta Menu for the language picker.

## Expected failure

The native reference preserves order and earns behavior credit. An Anta fixture
can select both languages but reads only the first submitted entry.

## Ideal implementation

Use a named, registered multiple Select. Read all entries for that name with
`FormData.getAll()` and keep their submitted order.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-native/) · [Reference pass](fixtures/pass/)

The [single-value fixture](fixtures/fail/) uses Anta but reads only the first
submitted language.

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.

[Expanded option labels](fixtures/pass-expanded-label/) adds language codes to the labels while preserving selection order in FormData.
