# Upload progress and retry

## Purpose

Exercise Loader, determinate Progress, Banner, and directly rendered Toast and Toaster while using the starter's upload service. See the [prompt](#prompt) and [grader](grader.mjs).

## Prompt

<!-- prompt -->

Complete the file upload screen using the existing picker and upload service. Show an indeterminate preparation indicator until transfer begins, then show the transfer percentage. If the upload fails, show an error and a Retry action. Retrying must use the selected file and show progress again. On success, show one dismissible completion notice.
<!-- /prompt -->

## Scoring

The grader selects a file, observes preparation and transfer, retries the deterministic failure, and dismisses the completion notice. It checks the Anta components and directly rendered Toast composition.

## Expected failure

An indeterminate progress indicator hides the known transfer percentage while failure and retry still work.

## Ideal implementation

Use Loader without a value for preparation, Progress with the transfer value, Banner and Button for failure and retry, and Toast inside Toaster for the completion notice.

## Origin

This workflow sample has no known production origin.

## Grader reference cases

[Reference pass](fixtures/pass/) shows the percentage. [Reference failure](fixtures/fail/) omits it.
