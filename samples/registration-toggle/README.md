# Submit a device serial only when registration is enabled

## Purpose

Use Anta Checkbox to govern a conditional form field while preserving native
form values and validation.

**Starter app.** The supplied code already uses Anta `Checkbox` and `Input`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

In the existing integration form, add a checkbox labeled **Register this device** and a text field labeled **Serial number**. When unchecked, Submit must omit the serial number. When checked, an empty serial must block submit with an accessible error; entering `SN-42` and submitting must show **Serial: SN-42**.

<!-- /prompt -->

## Scoring

**Anta use.** Register this device uses Anta Checkbox.

**Behavior.** Unchecked submission omits the serial. Checked submission blocks
an empty serial and shows the entered serial after valid input.

**Diagnostic.** The grader records the entered value and receipt.

## Expected failure

The reference handles unchecked submission and rejects an empty serial. After
valid input, it leaves the receipt at the earlier value.

## Ideal implementation

Use Anta Checkbox for the toggle. Apply required-field validation only while
registration is enabled. Save the actual serial from a valid submission.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-entered-serial/) · [Reference pass](fixtures/pass/)

The [validation fixture](fixtures/fail/) covers a separate
failure where an empty serial is allowed.
