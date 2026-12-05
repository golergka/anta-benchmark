# Contact channel preview

## Purpose

Apply Anta RadioGroup's controlled selection requests and synchronize the
preview with form reset.

**Starter app.** The supplied code already uses Anta `Button` and `RadioGroup`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Show a live preview of the selected contact channel beside the form. The preview should reflect the current selection.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts with email.
- Selects sms.
- Reset restores email.

**Anta use.** The grader requires an Anta RadioGroup for the contact options.

## Expected failure

Using a post-change callback leaves the preview on Email after selecting SMS.
Other fixtures can select SMS and still leave the preview stale after reset.

## Ideal implementation

Apply the request in `onStateChange` and restore the initial channel on reset.
In an uncontrolled implementation, synchronize the preview with the applied
value and reset.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [reset failure](fixtures/fail-uncontrolled-reset/) keeps the
selection uncontrolled but leaves the preview stale after reset. The
[controlled reset failure](fixtures/fail-controlled-reset/) ignores a reset request with no selected value.
