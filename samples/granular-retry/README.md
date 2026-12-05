# Granular retry button

## Purpose

Register Anta Button through its granular element entry when the task requires
individual imports.

**Starter app.** The supplied code already uses Anta `Tag` and `Title`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Add a Retry button to the upload panel. It should call the existing retry action with mouse and keyboard. Keep the project's per-component imports.

<!-- /prompt -->

## Scoring

**Behavior**

- Pointer retries.
- Keyboard retries.

The Anta-use score checks for a registered Anta Button.
The source score checks that the project keeps individual component imports.

## Expected failure

The reference loads the Button wrapper and stylesheet without its browser
definition. Pointer retry works, but keyboard retry fails.

## Ideal implementation

Load the granular Button element and stylesheet with the wrapper. A bundle can
restore behavior and registration, but the route check requires granular
imports.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Full-bundle reference](fixtures/fail-full-bundle/) preserves behavior and Anta use. It fails the source check.
