# Write and test an Anta grader

The shared browser checks cover browser errors, registration, styles, and
tokens. These failures affect behavior in all setup modes. Preconfigured
samples also record setup failures under Anta use and diagnostics. Use the
shared checks for these requirements.

The renderer spy records the active renderer and observed factory in
`diagnostics.rendererConfiguration`. Next.js build evidence appears under
`prerender`. A confirmed renderer mismatch affects Anta use. Insufficient
evidence leaves the score as is.

## Define the checks

1. Describe the shortest browser or source check for each outcome in the
   sample README. For ambiguous criteria, ask a reviewer to identify
   plausible false passes and false failures before implementation.
2. Score each requested product outcome. If an implicit requirement matters
   to Anta use, ground it in the starter, documentation, or standard engineering
   practice. Record other observations as diagnostics.
3. Export `behavior(context)` and `use(context)` from every grader module.
   Each function returns an array of failure messages. The runner loads the
   module, sets up the page, invokes the functions, and calculates the scores.
4. Give each behavior check a unique name. Use `check(name, test)` for a test
   that returns a boolean. Wait for the resulting state before reading it.
   Return `failures()` to return the failed checks for that phase.
5. Use `checkAntaComponent(locator, tag, description)` to check that a specific
   control uses Anta. It checks for one matching element, the requested tag,
   registration where applicable, and provenance from the installed Anta
   implementation or stylesheet. Scope the locator to the relevant control.
   Use `requireUse(message, test)` for other Anta-use checks and
   `requireSource(message, test)` for source checks.
   For a composed JSX export without its own host, use `usesAntaJsx` along
   with browser checks on the control that performs the task.
6. Run all independent checks so the grade reports each failure. Describe
   the missing control, registration, style, or relationship in the message.

The runner loads a fresh page before `use`. If that phase needs an open menu,
dialog, or another state, set it up in `use`. Keep behavior assertions in
`behavior` and Anta requirements in `use`.

Resolve the same control in both phases. Check that the Anta component owns
the control, popup, or panel relationship the grader exercises. For a
composition, check each participating control.

```js
export async function behavior({ page, check, failures }) {
  await check('Settings is visible', () =>
    page.getByRole('heading', { name: 'Settings' }).isVisible(),
  )
  return failures()
}

export async function use({ page, checkAntaComponent, failures }) {
  await checkAntaComponent(
    page.getByRole('button', { name: 'Save' }),
    'a-button',
    'Anta Save button',
  )
  return failures()
}
```

A grader can export `environment` for a Vite or Next.js production build
(`vite` or `next`), onboarding in development mode (`onboarding`), or
installation checks without a development server (`host`). Production
onboarding checks can use `uses(tags, message, locator)` to check the
registered component in a built bundle. The runner also checks the installed
package against the evaluated Anta package.

## Check for grading bias

- Derive required labels, roles, structure, and actions from the requirements.
  Accept equivalent implementations when the task leaves a choice open.
  Find a section by its product heading or its relationship to a control.
  Accept equivalent accessible names and read results in the format the app
  presents.
- Include fixtures for distinct valid structures and controls, simultaneous
  failures, and distinct causes of the same symptom. Include a behavior pass
  that fails Anta use.
- If checks can pass independently, add a partial-failure fixture. Assert
  each affected named check in `steps`.
- Start with fresh state if another check changes a prerequisite. If timing
  is specified, use the browser clock.
- When a prompt variant adds a requirement, read `ANTA_GRADER_CONTEXT_LEVEL`.
  Test the baseline. Set `context_level` in the variant fixture's
  `expected.json` to the matching README prompt block ID.
- Check which prompt the full and baseline cohorts select after adding a
  variant. Document how to run the new variant and any original variants.

## Handle failed checks

- Write direct failure strings as reader-facing prose.
  Use `failures()` to return the results of named checks.
- Put each action and observation inside a named `check` that returns a
  boolean. Name the expected user-visible outcome once. Keep browser and
  server setup outside scored checks.
- If a required control is absent, fail its check. Let the shared grader
  handle action timeouts and ambiguous controls.
- Do not use `try/catch`, promise `.catch()`, or a rejected callback to
  `.then()` in sample graders. Use a shared, narrowly scoped fallback helper
  such as `optionalTimeout(operation, fallback)` from
  `runner/browser/interaction.mjs` for an expected timeout.
  Use `try/finally` when cleanup is necessary.
- Match locators to the requested control. When an action outcome and its
  accessible name, role, or description measure different things, check them
  separately. A fallback locator can test the action.
- If a failed prerequisite blocks another check, keep the dependent check
  in the score. Use `note('blockedChecks', ...)` to map each blocked check
  to its failed prerequisite.
- Use the runner's `reload` or `navigate` helper for navigation.
- Let unexpected exceptions reach Inspect as execution errors. Examples
  include invalid selectors, programming errors, and a browser that cannot
  start. Use the passing fixture to check that the grader can exercise each
  control.

The shared grader reports a failed interaction with the named outcome. It
keeps raw error details in developer diagnostics. Inspect reports unexpected
errors as execution errors.

**Good example.** The label states the outcome. The action stays inside the check.

```js
await check('Sales report actions include Start export', async () => {
  await page.getByRole('button', { name: 'Actions for Sales report' }).click()
  return page.getByRole('menuitem', { name: 'Start export' }).isVisible()
})
return failures()
```

**Bad example.** The grader returns raw Playwright details in a failure message.

```js
try {
  await page.getByRole('button', { name: 'Actions for Sales report' }).click()
} catch (error) {
  return [String(error)]
}
```

## Run the fixtures

Put the app source and an `expected.json` assertion file in each fixture.
Add a comment beside the code that explains why the relevant checks pass or
fail. Preserve working outcomes in the reference failure. When the harness
creates an installation-only fixture, document the manifest and lockfile
state in the fixture and comment the harness setup.

The integration test runs the production grader and compares the listed
fields with the actual grade. Include the fields needed to distinguish the
fixture. The assertions can cover these results:

| Field | Assertion |
| --- | --- |
| `use` | The submission passes the Anta-use checks. |
| `behavior` | Every behavior check passes. |
| `behaviorScore` | The fraction of behavior checks that pass. |
| `steps` | Each listed named behavior check has the specified result. |
| `sourceScore` | The submission meets any scored source constraint. |
| `context_level` | The harness selects this prompt variant before grading. |

Run both reference cases through the production grader. If a live verdict
disagrees with the submission, replay the saved app before changing the
prompt. [Grader test command](../../run-anta-benchmark/SKILL.md#run-grader-fixtures)
