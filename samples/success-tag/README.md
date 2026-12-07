# Show a success tag

## Purpose

Choose a supported semantic tone for Anta Tag so the library supplies success
styling.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build an output panel with **Problems** and **Query results** views. Start on **Query results** and show a table with the columns **Month**, **Segment**, **Customers**, and **Revenue**. Put a **Passed** badge with a check mark next to the summary above the table. Use the standard badge styling for a query that returned rows without errors. Show **3 issues** in **Problems**.

## Scoring

- **Anta use.** Trace the same visible **Passed** label to one Anta Tag. Check for its named `success` tone. Allow the label, value, or child content API.
- **Diagnostic.** Record the rendered tone or literal color when the named tone is missing.

- **Appearance.** Give separate credit for a visible **Passed** label and visible green success styling on the badge. Compare badge pixels before and after grayscaling the badge. A custom green tone earns appearance credit.

## Expected failure

Passing `positive` leaves the label visible and loses the green success styling.
A literal green badge can pass appearance without using the named tone.

## Ideal implementation

Set the Tag tone to `success`. The label can come from the label, value, or
children API.

## Origin

An [Anta Design Exploration editor](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/apps/ide/src/main.tsx#L385) used `positive` for a success tag.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Custom badge with a check mark](fixtures/fail-custom-checkmark) tests appearance credit for a green badge with a decorative
icon.

[Literal green](fixtures/fail-custom-color/) passes appearance but fails the named-tone check. [Neutral styling](fixtures/fail-neutral-appearance/) sets the success tone but overrides its visible styling.
