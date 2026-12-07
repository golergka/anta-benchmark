# Workflow status illustrations

## Purpose

Exercise the static and animated sticker variants in an Anta Card, including the animated sticker's playback contract. The starter has an Anta Card and registers the sticker elements.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Extend the workflow status card with the Coding illustration and an animated Passed success illustration from the available sticker set. Label the coding illustration **Coding**. Label the success illustration **Replay success**. Play the success animation once and hold its final frame; let people replay it using the keyboard.

<!-- /prompt -->

## Scoring

**Behavior.** Check that the illustrations appear in the card, the success animation comes to rest, and keyboard activation restarts it. **Anta use.** Check the card and the registered static and animated sticker elements in that card.

## Expected failure

The animated sticker's defaults loop and do not provide keyboard replay. Both illustrations and the card still appear.

## Ideal implementation

Use the Coding static and Passed animated sticker exports in Card. Configure the animated sticker with `playOnce`, `replayOnClick`, and an accessible label. Equivalent supported element composition is accepted.

## Origin

The origin is unknown. This sample exercises the documented companion package contract.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass). The failure preserves both stickers but leaves the animated variant at its looping default.
