# Card header action

## Purpose

Add an action to Anta Card's public header while preserving the title and
subtitle in its title region.

**Starter app.** The supplied code already uses Anta `Card`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a View report button to the API health card header, beside the title. Activating it should show “Report opened” in the card. Keep the title and subtitle together and keep the header readable at narrow widths.

<!-- /prompt -->

## Scoring

**Behavior**

- Report opens.
- Header fits at narrow width.

**Anta use.** The grader requires an Anta Card. Its title region contains the title and subtitle. Its header contains the View report action.

## Expected failure

The reference opens the report and fits at narrow width. Its action does not
belong to the Card header.

## Ideal implementation

Keep the named action in the header and the subtitle in its own title region.
Allow the heading and action to fit at narrow widths.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
