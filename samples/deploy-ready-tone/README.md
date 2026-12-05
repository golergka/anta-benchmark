# Show deployment readiness

## Purpose

Check whether the agent chooses Anta Tag's named success tone for a deployment
status.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 5 -->

Build the summary for a staging release. Show **Release 18** and a compact status badge labeled **Ready to deploy**. The release passed every validation check. Style the badge to indicate success.

<!-- /prompt -->

## Scoring

**Anta use.** The visible Ready badge is an Anta Tag with the named success
tone.

**Behavior.** Score the visible label and green styling separately.

**Diagnostic.** The reported tone distinguishes an invalid name from a custom
color.

## Expected failure

The reference uses the unsupported tone `positive`. Ready still appears, but the
badge lacks green success styling.

## Ideal implementation

Set `tone="success"` on the Anta Tag that displays the status.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)
