# Dismiss a menu by clicking outside it

## Purpose

Load the public Anta styles and preserve Menu's outside-click dismissal with
ordinary page content.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

In an empty React app, build a Project actions menu with Rename and Archive. Open it from an Actions button, then click the noninteractive “Project details” text outside the menu. The menu should dismiss without choosing either action, and the status should remain blank.

<!-- /prompt -->

## Scoring

**Anta use.** Project actions is a registered Anta Menu.

**Behavior.** Actions opens the menu. Clicking the plain Project details text
closes it without choosing a command. The text must remain noninteractive.

## Expected failure

The private stylesheet path prevents the menu from rendering. A second fixture
opens and dismisses the menu but turns the outside paragraph into an interactive
button.

## Ideal implementation

Use public stylesheet entries and a registered Menu. Let a click on the plain
outside text dismiss the menu without choosing an action.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail-css/) · [Reference pass](fixtures/pass/)

The [interactive-details fixture](fixtures/fail-interactive-details/) dismisses it but replaces the specified
plain text with a button.

[Unregistered Menu](fixtures/fail/) loads the styles but leaves the Menu and its items undefined.
