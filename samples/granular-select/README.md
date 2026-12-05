# Granular country Select

## Purpose

Register the Menu behind Anta Select while preserving a granular import route.

**Starter app.** The supplied code already uses Anta `Input` and `Title`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a country selector to the profile with United States and Canada options. Selecting Canada must update the existing country code to ca. Keep the project's per-component imports.

<!-- /prompt -->

## Scoring

The behavior score checks that selecting Canada updates the visible country code.
The Anta-use score checks for a registered Anta Menu.
The source score checks that the project keeps individual component imports.

## Expected failure

The reference imports the Select layout without defining its Menu. It satisfies
the route check but cannot select Canada.

## Ideal implementation

Use the granular Select layout and Menu element registration. The existing
trigger or a separate Anta trigger can drive selection.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Custom trigger reference](fixtures/pass-custom-trigger/) uses a separate Anta trigger. [Full-bundle reference](fixtures/fail-full-bundle/) preserves
behavior and Anta use. It fails the source check.
