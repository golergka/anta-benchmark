# Upload retry

## Purpose

Migrate the actual Retry action to Anta and load the full JavaScript and CSS
bundle required by the task.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install @antadesign/anta in this project and set it up using its full JavaScript bundle and companion stylesheet. Replace the existing Retry control with an Anta control. Preserve the file name, progress, failed state, and mouse and keyboard retry behavior.

<!-- /prompt -->

## Scoring

**Behavior**

- File and progress.
- Initial upload failed.
- Pointer retries upload.
- Keyboard retries upload.

The Anta-use score checks the installed package and a registered Anta retry button.
The source score checks that the app loads the full JavaScript bundle and its stylesheet.

## Expected failure

The native action still retries by pointer and keyboard but misses Anta use. The
granular fixture keeps the Anta action working and fails only the route check.

## Ideal implementation

Install the evaluated package and use a registered Anta Button for Retry with
the public bundle and bundled styles. Keep both retry paths working.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Text progress reference](fixtures/pass-percent/) reports progress as a visible percentage.

[Completion wording reference](fixtures/pass-completed/) reports completion as “Completed.”

[Granular reference](fixtures/fail-granular/) preserves behavior and Anta use. It fails the full-bundle
source check.

[Unrelated-control reference](fixtures/fail-unrelated-control/) keeps Retry native and adds a separate Anta button. It fails
Anta use.
