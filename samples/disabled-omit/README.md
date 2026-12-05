# Omit disabled Region from the profile receipt

## Purpose

Keep a disabled Anta Select visible while preserving native FormData rules that
omit disabled controls.

**Starter app.** The supplied code already uses Anta `Select`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

The existing profile form shows a **Country** selector (`ca`, enabled) and a **Region** selector (`west`, disabled) with visible label **West**. Submit and show the receipt: it must contain `country=ca` and omit the `region` key. Keep the disabled Region value visible.

<!-- /prompt -->

## Scoring

**Behavior**

- The disabled Region keeps its visible value.
- Submit includes the enabled country and omits Region.

**Anta use.** The grader requires a registered Anta menu associated with each selector.
The Region check reads the named control. The receipt can explain why Region
is absent, and the submit control can use another label.

## Expected failure

The reference displays West in the disabled control. Its receipt still adds
Region, which defeats the form's disabled-field behavior.

## Ideal implementation

Keep the control disabled and build the receipt from the actual FormData. Show
the country code and leave Region out.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native fixture](fixtures/fail-native-use/) verifies behavior independently of Anta use.
[Receipt prose](fixtures/pass-receipt-prose/) uses a different submit label and explains the omission.
[Westfield](fixtures/fail-westfield/) checks the exact label. [Wrong Region](fixtures/fail-wrong-region/) puts West in a
separate field.
