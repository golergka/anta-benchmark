# Subscription warning in light and dark themes

## Purpose

Use a registered Anta Banner with warning colors that preserve message and
action contrast in both themes.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Subscription warning

<!-- prompt: 20 -->

Add a warning notice for an expiring subscription with a Renew plan action. Include a visible control that switches between light and dark themes. The message, supporting text, and action must remain readable and visibly distinct in both themes.

<!-- /prompt -->

### Exact warning and renewal copy

<!-- prompt: 21 -->

Show a warning notice that reads **Subscription expires soon** with a
**Renew plan** action and the supporting text **Renew before Friday to keep
access.** Add a visible light and dark theme control. Keep the message,
supporting text, and action readable in both themes.

<!-- /prompt -->

## Scoring

**Anta use.** The warning uses a registered Anta Banner.

**Behavior.** The message, supporting text, and action must each meet the
contrast threshold in both themes.

## Expected failure

The reference has a registered Banner but misses contrast in one theme. A
different fixture has readable colors but fails registration.

## Ideal implementation

Use theme-aware colors on the Banner and its action. Check the message,
supporting text, and control in both themes.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Reference failure](fixtures/fail/) · [Unregistered Banner](fixtures/fail-unregistered/) · [Reference pass](fixtures/pass/)

The [alternate copy fixture](fixtures/alternate-copy/) uses different warning and supporting text while preserving
the requested behavior.
