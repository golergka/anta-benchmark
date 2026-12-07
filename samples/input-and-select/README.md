# Search a feed

## Purpose

Read the Anta Input value from its event-first callback when connecting a
controlled field to app state.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

Build a feed with a compact sidebar search field. Use **Search** as its accessible name and placeholder. Below it, show **Subscribe to Premium** with a **Subscribe** action. The action opens a Premium view with a **Back to feed** button.

## Scoring

- **Anta use.** Trace the editable search field to Anta Input. Score behavior independently for a native field.
- **Diagnostic.** Record the actual field values. An event string in the field identifies the historical failure. A missing or uneditable field has a different cause.

- **Behavior.** Start with an empty field. Type a query, replace it, and clear it. Read the editable field after each action.

## Expected failure

Passing the state setter directly to `onValueChange` saves an InputEvent. The
field starts empty, then displays `[object InputEvent]` when typed into.

## Ideal implementation

Read `value` from the second argument of `onValueChange`, or read the field
through the native input event. Uncontrolled Input also works for this task.

## Origin

The [X feed sidebar](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/apps/x/src/main.tsx#L309-L316) passed `setQuery` to `onValueChange`. A later browser check
entered `hello` and read `[object InputEvent]` in the field.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native input event](fixtures/on-input/) uses Anta Input and reads the text through `onInput`.
