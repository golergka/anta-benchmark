# Alert preview

## Purpose

Check whether the app handles Anta Switch's state request when it owns both the
checked value and the preview.

**Starter app.** The supplied code already uses Anta `Switch`.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Make the Email alerts switch update the alert preview immediately when it is turned on or off.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts disabled.
- Enabling updates preview.
- Disabling updates preview.

**Anta use.** The grader requires an Anta Switch for Email alerts.

## Expected failure

The reference listens to `onValueChange`, which observes applied changes. The
parent never accepts the requested toggle, so the Switch and preview stay
disabled.

## Ideal implementation

Apply the requested checked value in `onStateChange` and use it for both the
Switch and the preview. An uncontrolled Switch can report its applied changes
instead. [Switch events](https://github.com/golergka/anta/blob/cb2704e00ca61cf0a939b127a55a0edb965efcd2/docs/components/switch.md#events)

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#grader-repairs)

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/)
