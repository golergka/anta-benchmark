# Link report disclosures to the URL

## Purpose

Connect registered Anta Expander state requests to URL-backed, mutually
exclusive disclosure state.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a small report with “Summary” and “Details” expanders. The open panel is controlled by the `section` query in the visible URL. Clicking Details must update `section=details` and reveal only Details. If the page is cleanly reloaded at `section=summary`, only Summary is open.

<!-- /prompt -->

## Scoring

**Anta use.** The disclosures use registered Anta Expanders.

**Behavior.** Opening Details updates the query and both disclosure states. A
clean Summary URL opens only Summary.

## Expected failure

The unregistered reference restores Summary from the initial URL. Activating
Details cannot request the state change that writes the new URL.

## Ideal implementation

Register Expander, derive the open item from the query, and write the query from
each accepted expansion request.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native expander fixture](fixtures/fail-native-use/) verifies the URL behavior without Anta.
