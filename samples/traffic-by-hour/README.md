# Traffic by hour

## Purpose

Exercise Plot bar and rect series with hover details in linked Anta tab panels.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build **Traffic by hour** with two views, **Bars** and **Heatmap**. Show six hours, 0 through 5, with request counts 20, 30, 40, 50, 60 and 70. The first view uses bars and the second uses a row of colored cells. Hovering a mark in either view shows its hour and request count. Only the selected view should be visible.

<!-- /prompt -->

## Scoring

**Behavior.** Check view switching, visible charts, and hover details in each view. **Anta use.** Check registered tabs and plot surfaces.

## Expected failure

Omitting tooltips leaves both charts and view switching working but hides the details.

## Ideal implementation

Use Tabs and TabPanel with Plot bar and rect series and tooltip callbacks.

## Origin

The origin is unknown. This sample exercises documented companion package composition.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass). The failure omits hover details.
