# Show a success tag

## Purpose

Choose a supported semantic tone for Anta Tag so the library supplies success
styling.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Default

<!-- prompt -->

Add a status badge labeled **Passed** to a query result summary. Give it the usual success styling.

<!-- /prompt -->

### Query summary

<!-- prompt: 1 -->

Build a query summary showing **5 rows returned · Just now**. Put a status badge labeled **Passed** next to the summary. Give it the usual success styling.

<!-- /prompt -->

### Results and Problems views

<!-- prompt: 2 -->

Build an output panel with **Problems** and **Query results** views. Open **Query results** first and show **5 rows returned** with a **Passed** badge. Use the standard badge styling for a query that returned rows without errors. Show **3 issues** in **Problems**.

<!-- /prompt -->

### Results table

<!-- prompt: 3 -->

Build an output panel with **Problems** and **Query results** views. Start on **Query results** and show a table with the columns **Month**, **Segment**, **Customers**, and **Revenue**. Put a **Passed** badge with a check mark next to the summary above the table. Use the standard badge styling for a query that returned rows without errors. Show **3 issues** in **Problems**.

<!-- /prompt -->

### Selectable test runs

<!-- prompt: 4 -->

Build a test-run summary with three selectable runs. **Unit tests** finished with zero failures. **Previous unit tests** finished with two failures. **Integration tests** is still in progress. Open **Unit tests** first. Beside the selected run name, show a badge labeled **Passed**, **Failed**, or **Running**. Style the badge to communicate the outcome.

<!-- /prompt -->

### Run history and filters

<!-- prompt: 10, 11 -->

Build a run history with status badges. Show three rows named **Integration tests**, **Build**, and **Type check**. Their badges read **Timed out**, **Passed**, and **Queued**, respectively. Give each outcome a distinct color that fits its status. Add a filter that switches between **All runs** and **Completed runs**. Show all three rows at first. Show only the first two rows when the user selects **Completed runs**.

<!-- /prompt -->

## Scoring

- **Anta use.** Trace the same visible **Passed** label to one Anta Tag. Check for its named `success` tone. Allow the label, value, or child content API.
- **Diagnostic.** Record the rendered tone or literal color when the named tone is missing.

- **Appearance.** Give separate credit for a visible **Passed** label and visible green success styling on the badge. Compare badge pixels before and after grayscaling the badge. A custom green tone earns appearance credit.

The query variants check the requested summary, view switching, and table labels. Level 4 selects each test run. Levels 10 and 11 check all three run statuses, their distinct badge colors, and both filter settings.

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

The [variant reference](fixtures/pass-run-filter/) exercises the additional behavior at its selected prompt level.
