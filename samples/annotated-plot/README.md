# Annotated measurements

## Purpose

Exercise a Plot custom series in data coordinates and app-owned PlotSurface drawing on resize. The starter provides a chart and a separate surface.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Extend the measurement viewer. Mark the point (3, 5) on the chart with a red square containing a small white center dot. Add **Zoom in** to show x=0 through 5 and **Reset range** to restore x=0 through 10; the mark must remain at the same data point as the range changes. Draw a blue square in the center of the separate drawing surface, and keep it centered when its width changes.

<!-- /prompt -->

## Scoring

**Behavior.** Check that the red marker has a white center and stays square as it follows the chart range. Resize the browser to check that the blue square stays centered. **Anta use.** Check both registered surfaces and Plot's custom series.

## Expected failure

A fixed-pixel annotation stays in place when the chart range changes, although the surface redraw still works.

## Ideal implementation

Use a Plot custom series and its x/y scales for the two-color data point. Use PlotSurface measurement notifications and prepare its canvas again before redrawing.

## Origin

The origin is unknown. This sample exercises documented companion package contracts.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass). The failure fixes the annotation to canvas coordinates. [Plain marker](fixtures/fail-plain-marker) retains zoom and resize behavior but omits the white center.
