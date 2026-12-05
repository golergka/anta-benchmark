# Submit profile settings from a toolbar

## Purpose

Keep Anta Select associated with its form when submission starts from a toolbar
outside that form.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a **Country** selector to the existing profile form. Offer United
States (`us`) and Canada (`ca`), starting with United States. Put **Save** in
the toolbar outside the form. Save must submit the profile form and show the
selected country code in the receipt.

<!-- /prompt -->

## Scoring

**Behavior**

- Canada can be selected.
- Save outside the form submits the selected country.

**Anta use.** The grader requires a registered Anta Menu for the country picker.

## Expected failure

The native reference reports the correct value and fails Anta use. In the
disconnected Save fixture, choosing Canada works but the outside button never
submits.

## Ideal implementation

Use a named, registered Select with a form-associated Save button. The button
can refer to the form by ID.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-native/) · [Reference pass](fixtures/pass/)

The [disconnected Save fixture](fixtures/fail/) shows a separate
failure where the external button never submits.

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.
