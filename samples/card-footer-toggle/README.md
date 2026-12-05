# Stateful Card footer action

## Purpose

Place an independent action in Anta Card's public footer while preserving the
existing title and body.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

### Backup card and footer

<!-- prompt: 20 -->

Build a card headed **Backup options**, described by **Choose where backups are stored**. Add a **Show details** action in the card footer. It toggles **Daily snapshots** and **Weekly snapshots** on and off while keeping the heading and body content intact.

<!-- /prompt -->

### Explicit show and hide

<!-- prompt: 21 -->

Build a card headed **Backup options**. Show **Choose where backups are stored** as its description. Put a **Show details** action in the card footer.

The action reveals **Daily snapshots** and **Weekly snapshots** on the first activation and hides both on the next. Keep the heading and description visible throughout.

<!-- /prompt -->

## Scoring

**Anta use.** An Anta Card contains the heading, and its footer owns Show
details.

**Behavior.** The heading, description, and action remain visible. Activating
the action opens and closes both option rows.

## Expected failure

The reference toggles the details in both directions. It places the action
outside the Card footer and loses the composition score.

## Ideal implementation

Place the action in the Card footer and keep the option rows in the body.
Preserve the existing heading and bind both toggle directions.

## Origin

This control extends the earlier Card-region findings to the public footer.
[Source finding](https://github.com/golergka/anta-design-exploration/blob/5a1f4eea1fb0e5d717314c768422c181d2cd30cc/benchmarks/anta-agent-findings.md#dashboard-cards--the-agent-imported-card-and-rebuilt-its-header)

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)
