# Dispatch desk

## Purpose

Exercise component choice across date, time, suggestions, constrained selection, exclusive choices, and multiline input. [Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Modernize the existing dispatch desk while preserving the form and its submit and reset behavior. Keep the pickup day as an inline month grid and the paperwork deadline separately editable or choosable. The pickup time should have separate editable time segments. Offer destination suggestions but allow new text. Make the fixed carrier list searchable and submit its ID. Show delivery speeds together as exclusive choices, and keep the note multiline. A booking displays all submitted values; Reset restores the original values and clears the booking.

<!-- /prompt -->

## Scoring

Behavior checks exercise distinct values, submission, and reset. Anta use checks cover the calendar, date and time fields, destination suggestions, carrier selection, speed group, and multiline note.

## Expected failure

The native starter keeps the booking workflow but does not use the library components. The partial reference adopts only a subset.

## Ideal implementation

Use Calendar, InputDate, InputTime, InputAutocomplete, searchable Select, RadioGroup, and multiline Input. Keep the pickup and deadline independent and submit the carrier value rather than its label.

## Origin

Origin unknown.

## Grader reference cases

[Reference failure](fixtures/fail/) · [Reference pass](fixtures/pass/) · [Partial use](fixtures/fail-partial/) · [Labeled receipt and hints](fixtures/pass-receipt/) · [Wrong carrier receipt](fixtures/fail-wrong-receipt/)

The labeled receipt accepts non-JSON output and hinted speed names. The wrong carrier receipt must fail even when the controls work.
