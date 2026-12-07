# Export jobs

## Purpose

Exercise Anta Menu composition, Progress, Loader, Toast, and Toaster in a working export screen. The [prompt](#prompt) requests a migration; the [grader](grader.mjs) checks the resulting behavior and components.

## Prompt

<!-- prompt -->

Migrate this UI to Anta. Preserve its existing behavior.

<!-- /prompt -->

## Scoring

Behavior checks cover scoped and grouped actions, the disabled command, copy command, preparation and byte progress, and independent undo. Anta use checks the menu and its composition, loader, progress, toaster, and toast.

## Expected failure

The starter uses native markup and preserves the behavior but lacks the Anta components. The partial fixture migrates progress alone.

## Ideal implementation

Use Menu with MenuGroup, MenuItem, MenuItemCopy, and MenuSeparator for each report. Use Loader during preparation, Progress for bytes, and Toast inside Toaster for each independent undo.

## Origin

Origin is unknown. This sample tests migration from a working application.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass) · [Partial migration](fixtures/fail-native). The native starter preserves the interaction; the partial fixture demonstrates incomplete component adoption.
