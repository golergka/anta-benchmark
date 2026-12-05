# Keep activity timestamps readable

## Purpose

Use Anta Text for secondary metadata and preserve contrast when choosing a
quieter style.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a compact activity feed with three events. Show each event's author, timestamp, and secondary metadata. Secondary metadata should be visually quieter but remain readable and meaningful. Preserve each event title and status label.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Text for each timestamp.

**Behavior.**

- The feed shows three distinct events and timestamps.
- Secondary timestamps are readable and visually quieter than titles.

## Expected failure

The reference shows all entries and timestamps, but the Anta Text colors fail
the contrast check.

## Ideal implementation

Use Anta Text for each timestamp. Apply a secondary text style that still
reaches 4.5:1 contrast against its background.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

The [native alternative](fixtures/fail-native/) meets the visual
requirements but misses the requested component.

The [plain markup fixture](fixtures/fail-plain-markup-use/) verifies a readable feed without semantic timestamp
elements.
