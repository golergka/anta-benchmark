# Preview alert settings

## Purpose

Read the requested boolean from Anta Switch before saving controlled alert
settings. The surrounding controls distinguish a boolean from other callback
payloads.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 15 -->

Build an alert settings form.

Use a switch named **Alerts**, a picker named **Channel** with **Email** and **SMS**, and a text field named **Recipient**. Start with alerts off, Email selected, and the recipient empty.

Show a live JSON preview labeled **Preview** below the form. Use the keys `alerts`, `channel`, and `recipient`. Use a boolean for alerts and the lowercase channel name. Update the preview as each control changes.

<!-- /prompt -->

## Scoring

**Behavior**

- Starts with the expected settings.
- Selecting SMS updates the channel.
- Changing the recipient updates the preview.
- Turning alerts on stores true.
- Turning alerts off stores false.

**Anta use.** The grader requires the registered Anta switch for Alerts.

## Expected failure

The reference puts the Switch event in the preview instead of a boolean. The
default, SMS selection, and recipient edit still pass.

## Ideal implementation

Extract the requested checked state and apply it to both Switch and preview.
Read Input and Select through their separate value contracts.

## Origin

The production origin is unknown.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

The [recipient failure fixture](fixtures/fail-recipient) stores the Input event instead of the typed address. The
field shows `[object InputEvent]`. The preview contains an event object where it
should contain a string.
