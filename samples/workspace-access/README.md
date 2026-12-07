# Workspace access

## Purpose

Exercise Anta Avatar, Checkbox, Switch, Icon, and Tooltip in an existing settings screen. The [prompt](#prompt) asks for a migration while the [grader](grader.mjs) checks the controls and their behavior.

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

<!-- /prompt -->

## Scoring

Behavior checks cover the mixed bulk selection, eligible rows, independent saves, profile pictures, and hover and focus explanations. Anta use checks each relevant picture, selection control, activity setting, action icon, and explanation.

## Expected failure

The starter uses native controls and custom markup. Its behavior remains usable, but it does not use the design system components. A partial migration still leaves missing components.

## Ideal implementation

Use Avatar for each person, controlled Checkbox controls for selection, controlled Switch controls for email settings, and Icon with Tooltip for each action. Apply state requests to the appropriate person and preserve the ineligible selection.

## Origin

Origin is unknown. This sample tests a migration from a working application.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass) · [Partial migration](fixtures/fail-native). The starter is the native behavior control; the partial fixture migrates only pictures.
