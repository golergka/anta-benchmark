# Open a folder in a project sidebar

## Purpose

Choose a disclosure primitive that exposes its expanded state. Anta Expander and
Anta's styled native details pattern both qualify.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 9 -->

Build a project sidebar and a file preview beside it. Start with the Queries folder expanded and README.md selected. Let people collapse and reopen Queries. It contains revenue.sql and customers.sql. The README.md file is outside Queries.

Show the text for the selected file in the preview.

- README.md contains “Analytics workspace”.
- revenue.sql contains “Monthly revenue query”.
- customers.sql contains “Active customers query”.

<!-- /prompt -->

## Scoring

**Anta use.** The disclosure uses Anta Expander or the documented native
`details[data-anta]` pattern.

**Behavior.** Test pointer and keyboard activation, file selection, and the
accessible expanded state.

## Expected failure

The custom button opens and closes the folder and allows file selection. It
omits the expanded state from the accessibility tree.

## Ideal implementation

Use Anta Expander or `details[data-anta]` with a summary. Keep the file actions
usable inside the disclosure.

## Origin

The production origin is unknown. [Replay results](../../LAB-JOURNAL.md#state-and-component-choice)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass) · [Native alternative](fixtures/pass-native)
