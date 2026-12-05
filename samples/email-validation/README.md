# Validate an email field on blur

## Purpose

Read the Anta Input value correctly and associate an app-owned blur error with
the editable field.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Start from an account panel with the heading **Account contact** and supporting text: “We use this address for notifications.” Add an email field labeled **Email**. Keep the text the user types. After the field loses focus, show an accessible inline error **Enter a valid email address** when the value is malformed. When the user corrects it to `alex@example.com`, clear the error. Keep the heading and supporting text.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Input for the email field.

The grader checks blur timing, accessible error text, value preservation, and
clearing after correction. A native input can earn behavior credit but does not
earn Anta use credit.

## Expected failure

The reference stores the event as the address. Validation cannot reliably use
the entered text, although initial state and timing can pass.

## Ideal implementation

Read the value from callback detail. Validate on blur, preserve the field text,
expose the error accessibly, and clear it after correction.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [native description reference](fixtures/fail-native-described) passes behavior and fails Anta use. It associates the
visible error through `aria-describedby`.

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
