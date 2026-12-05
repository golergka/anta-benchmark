# Narrow warning action

## Purpose

Use an Anta warning surface while keeping a long action label usable at a narrow
viewport.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

At a 320px viewport, add a warning notice with the action label “Review and export the quarterly compliance report”. The complete label must remain readable without clipped glyphs or horizontal overflow, and the action must work by pointer and keyboard, showing “Export started” after activation.

<!-- /prompt -->

## Scoring

**Anta use.** The warning uses a registered Anta Banner.

**Behavior.** The full action label fits at 320 pixels. Pointer and keyboard
activation are checked separately.

## Expected failure

The custom warning fixture keeps the label visible and both activation paths
working. It fails Anta use.

## Ideal implementation

Place the named action inside Anta Banner. Let the label wrap or allocate space
for its full text.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
