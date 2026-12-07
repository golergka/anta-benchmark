# Password recovery in a sign-in form

## Purpose

Choose Anta's navigation semantics for an action inside a form so activating it
bypasses form validation and submission.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Add a link beside a required Email field. Activating **Forgot password?** with Enter must navigate to `/reset` without submitting the form or showing the required-field error. The action must be keyboard focusable.

<!-- /prompt -->

## Scoring

**Anta use.** The labeled Email field uses Anta Input. The recovery control
uses Anta Button or Anta-styled link markup.

**Behavior.** The grader focuses recovery and presses Enter. It checks
navigation, keyboard focusability, and whether the form validates or submits.

## Expected failure

The Anta submit button is keyboard accessible. Enter invokes the form path and
does not reach password recovery.

## Ideal implementation

Render the Anta action with a navigation destination. Give the recovery action
an accessible name and leave form submission to the submit control.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The passing app places the recovery link alongside the Email text in its
Anta Input label and also renders an Anta Password field. The
[native Email fixture](fixtures/fail-native-email/) passes behavior and
fails Anta use. Its Anta Password field cannot earn credit for Email.
