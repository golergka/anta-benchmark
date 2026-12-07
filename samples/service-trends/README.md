# Service trends

## Purpose

Exercise a mixed Plot chart inside an Anta Card with a controlled Select and changing range.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build a **Service trends** card. Include a Service selector with API and Worker; start with API. Plot ten readings at x=0 through 9: API values rise from 20 by 3 per reading, Worker values fall from 75 by 4. Show the readings as a line with a filled area and point markers, and show a horizontal threshold at 60. Add **Zoom in** to show x=0 through 4 and **Reset range** to restore x=0 through 9. Changing Service updates the chart.

<!-- /prompt -->

## Scoring

**Behavior.** Check that changing the service and zooming change the rendered chart and that reset restores it. **Anta use.** Check the card, service select, and registered plot surface.

## Expected failure

A selector that does not update chart data leaves the chart unchanged while zoom still works.

## Ideal implementation

Use Plot line, area, scatter and rule series, with controlled Select state and a replaceable range.

## Origin

The origin is unknown. This sample exercises documented companion package composition.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass). The failure leaves the plotted data fixed.
