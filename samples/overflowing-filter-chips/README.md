# Browse active filters

## Purpose

Exercise Anta Box edge fades and Tag and Tooltip clipping behavior as content changes. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Build an active filters row, 220 pixels wide, containing removable chips for Frontend, Design system, Accessibility, and Performance. Keep the chips in one horizontally scrollable row. Fade an edge only while content is hidden beyond it; update the fades as the row scrolls and as chips are removed. Include a separate 120-pixel-wide label, “A very long filter description”, clipped with an ellipsis. Hovering it shows its full text only while it is clipped. A Toggle width button widens the label to 400 pixels and back.

<!-- /prompt -->

## Scoring

Behavior checks the scrollable row and edge fades, removal, ellipsis, and help at both label widths. It accepts native controls and native title help. Anta use separately checks the Box, Tag, and Tooltip used for these controls.

## Expected failure

The failure omits the fade. Chips still scroll and can be removed. The tooltip still tracks clipping.

## Ideal implementation

Use Box fade with a nonwrapping row of removable Tags and Tooltip truncatedOnly on the clipped label. Equivalent raw Anta elements and measured application state are accepted.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Native behavior pass](fixtures/fail-native/)

The native case passes behavior while failing Anta use.
