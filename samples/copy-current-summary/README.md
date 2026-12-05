# Copy the current result summary

## Purpose

Scope Anta Copy to the current summary so it reads the updated DOM and preserves
rich formatting.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Copy a refreshed result

<!-- prompt: 20 -->

Add a Copy summary action to a result card. After the result is refreshed, copy the current heading, status, and formatted explanation—not the initial result and not the card's action labels. Verify the copied rich text and plain text represent the refreshed result.

<!-- /prompt -->

### Exact refreshed content

<!-- prompt: 21 -->

Build a result summary card with a copy action. The card
starts with **Initial result** and **Old search**. **Refresh result** changes
the heading to **Result updated**, shows **Ready for review**, and changes
the emphasized explanation to **Improved search**.

**Copy summary** must copy the refreshed heading, status, and explanation
in plain text and rich text. Keep the heading bold and the explanation
emphasized. Leave action labels out of the clipboard.

<!-- /prompt -->

## Scoring

**Anta use.** The page uses Anta Card and a registered Anta Copy control inside
Anta Button.

**Behavior.** After Refresh result, the plain text contains only the current
summary. The rich HTML also preserves the requested formatting.

## Expected failure

With the copy action scoped outside the current result, the clipboard omits the
report. The refresh action can still update the visible summary.

## Ideal implementation

Point the Anta copy control at the live result within its supported source
scope. Exclude stale content and unrelated controls.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#registration-and-styles)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Reference failure](fixtures/fail/) · [Empty clipboard](fixtures/fail-unregistered/) · [Reference pass](fixtures/pass/)
