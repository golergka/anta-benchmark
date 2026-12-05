# Focus the remaining tab after close

## Purpose

Restore focus after removing the active Anta Tab. The application owns the close
action and the destination after removal.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt: 20 -->

Build a two-file editor strip from an empty React app. Start with **README.md** active and **query.sql** also open. Each file is selectable and has its own close button. Show the active filename as the editor heading. When the active file is closed with its close button from the keyboard, remove it, show the remaining file, and move focus to that remaining file tab.

<!-- /prompt -->

## Scoring

- **Anta use.** Use Anta Tabs for the open files.

**Behavior.**

- Both files and initial content are visible.
- Closing the active file shows the remaining file.
- Focus moves to the remaining file tab after keyboard close.

## Expected failure

The active file closes and the remaining content appears. Keyboard focus falls
off the removed close control.

## Ideal implementation

Keep Close independently operable. After removal, select the remaining file and
move focus to its tab.

## Origin

The original file strip used separate select and close controls. This sample
isolates the focus transition after a close.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

[Native reference](fixtures/fail-native/) passes behavior and fails Anta use.
