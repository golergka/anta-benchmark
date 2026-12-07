# Serialize an untouched Anta Select default

## Purpose

Register Anta Select's underlying Menu and the submit control so the untouched
default participates in native FormData.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a named native form with a selector that defaults to **Standard** (`standard`). **Submit** must show the selected value from native FormData even when the selector has never been opened.

<!-- /prompt -->

## Scoring

**Behavior**

- Untouched default serializes on submit.

**Anta use.** The grader requires a registered Anta Menu for the delivery picker.

## Expected failure

The JSX wrappers show a picker but leave the elements unregistered. Submission
cannot report the default in the reference.

## Ideal implementation

Register the interactive elements and give the Select its form name and default
value. Read the default from the submitted FormData.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)

[Paragraph pass](fixtures/pass-paragraph) shows the FormData result in ordinary text.
