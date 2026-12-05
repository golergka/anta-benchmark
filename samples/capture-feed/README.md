# Timeline and activity input

## Purpose

Configure Anta Capture to receive wheel input in both directions alongside
existing pointer capture.

**Starter app.** The supplied code already uses Anta `Capture`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Make the timeline canvas respond to the mouse wheel. Scrolling down over it should increase the timeline offset, and scrolling up should decrease it. Keep drag selection working.

<!-- /prompt -->

## Scoring

**Behavior**

- Wheel changes the offset.
- Wheel up reverses the offset.
- Drag selection still works.

**Anta use.** The grader requires a registered Anta Capture for the timeline canvas.

## Expected failure

The copied configuration accepts downward wheel input. Upward wheel input never
reverses the timeline offset, while drag selection still works.

## Ideal implementation

Enable both wheel directions on the timeline Capture and preserve its pointer
input handler.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[No wheel capture](fixtures/fail-no-wheel/) preserves drag selection while wheel input fails in both directions.
