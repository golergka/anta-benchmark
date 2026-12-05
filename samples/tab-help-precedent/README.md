# Tab hover explanation

## Purpose

Distinguish a truncation-only tooltip option from persistent hover help for a
label inside Anta Tabs.

**Starter app.** The supplied code already uses Anta `TabPanel` and `Tabs`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Show “Newest items first” when someone hovers the Recent tab. Show it even when the tab label fits in full. Keep the existing tab selection behavior.

<!-- /prompt -->

## Scoring

**Behavior**

- Recent label fits.
- Tab help appears on hover.
- Starred tab remains selectable.
- Recent tab remains selectable.

**Anta use.** The grader requires a registered Anta Tabs strip.

## Expected failure

The copied option tooltip activates only for truncated content. The complete
Recent label and tab selection still work, but its explanation never appears.

## Ideal implementation

Keep the registered Tabs and attach ordinary Tooltip help to the label. A native
title on the label can also meet this grader's hover requirement.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native-title pass](fixtures/pass-native-title/) uses a native title on the label.
