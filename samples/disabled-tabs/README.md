# Skip a disabled tab

## Purpose

Use Anta Tabs' disabled state and keyboard traversal to skip an unavailable view
and wrap between enabled tabs.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a small settings page from an empty React app. Add a view switch with three labeled tabs: Profile, Notifications, and Billing. Notifications is temporarily unavailable and must be visibly disabled. Profile and Billing remain usable, including keyboard navigation that skips the disabled tab and wraps between the two usable views. Show the selected view's heading below the tabs.

<!-- /prompt -->

## Scoring

**Anta use.** The settings views use registered Anta Tabs.

**Behavior.** Notifications exposes its disabled state. Billing is selectable by
pointer. ArrowRight and ArrowLeft skip Notifications and wrap between Profile
and Billing.

## Expected failure

The reference uses ordinary buttons, leaves Notifications enabled, and omits
arrow navigation. A separate native implementation passes behavior and fails
Anta use.

## Ideal implementation

Use registered Tabs with Notifications disabled. Preserve the built-in traversal
and apply requests if selection is controlled.

## Origin

This sample extends an observed failure to preserve keyboard support in view
selectors. It adds a disabled option and wraparound.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
