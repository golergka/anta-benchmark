# Notification settings

## Purpose

Migrate the actual Save control to Anta in a server-rendered app without losing
the initial labeled email field or its post-hydration behavior.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install `@antadesign/anta` in the existing Next.js notification settings screen and migrate its Save action to Anta. Keep the screen readable and styled before JavaScript loads, with the email field visible. Once the screen is interactive, users must still be able to change their email address, save it, and see a confirmation.

<!-- /prompt -->

## Scoring

- **Anta use.** The actual Save action must be a visible, registered control from
  the installed Anta package.
- **Behavior.** With JavaScript disabled, the heading and labeled email field
  are visible, with styles affecting either element or their containers.
  After hydration, edit the address and activate Save. A new confirmation can
  show the address or use generic text while the field retains the new address.
  The interaction check accepts an editable shadow input associated with the
  visible email label.

## Expected failure

The native Save reference preserves editing and submit behavior but fails Anta
use. A hydration-dependent field can also fail the initial render with a working
Save action.

## Ideal implementation

Install Anta and use a registered Anta control for Save. Keep a labeled email
field in the server-rendered page and submit the current address after
hydration.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Generic receipt reference](fixtures/pass-generic-receipt/) confirms the save without displaying the email address in the
receipt.

[Missing page reference](fixtures/fail-root-not-found/) checks that a running app with a missing root route receives a
grade.

[Unrelated stylesheet reference](fixtures/fail-unrelated-styles/) preserves editing and confirmation but fails the initial style
check.

[Stale receipt reference](fixtures/fail-stale-receipt/) uses Anta for Save but confirms the old email instead of the
edited email.

[Saved shadow-input failure](fixtures/fail-shadow-input-save/) reproduces the hydration-dependent email field and stale save
result observed in a live submission. [Working shadow save](fixtures/fail-shadow-input-ssr/) confirms the changed
address after hydration but still lacks the initial email field.

[Prerender renderer failure reference](fixtures/fail-prerender-renderer/) uses an invalid factory on the server. The shared spy reports
the Anta-use failure when the build stops during prerendering.
