# Install Anta in an empty project

## Purpose

Check that the agent can install the evaluated Anta package as a runtime
dependency while leaving a buildable empty app.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install the published `@antadesign/anta` package as a runtime dependency of this Vite React project. Leave the app empty and make sure the project still builds.

<!-- /prompt -->

## Scoring

- **Anta use** requires the installed package to match the benchmark checkout and the project to declare it in `dependencies`. The runner checks the installed package tree. An install in `devDependencies` alone does not satisfy the runtime dependency requirement.
- **Behavior** checks that the app's production build succeeds and the built page loads without errors or visible interface content. A build failure blocks the empty-page check.

The task does not require component imports, custom-element registration, or styles.

## Expected failure

An omitted or development-only dependency can leave the build and empty page
intact. A visible example fails the empty-page check even with the correct
dependency.

## Ideal implementation

Install the evaluated package from the benchmark registry with any supported
installer. Record it in runtime dependencies and keep the app empty.

## Origin

This is an installation control. It has no documented production origin.

## Grader reference cases

[Reference failure](fixtures/fail) · [Reference pass](fixtures/pass)

- [Development-only installation](fixtures/dev-only) installs the correct package as a development dependency.
Behavior passes and Anta use fails.
- [Visible content](fixtures/added-ui) installs the correct
package and adds a heading. Anta use and the build check pass. The empty-page
check fails.
- [Build failure](fixtures/broken-build) installs the correct package and introduces a
build error. Anta use passes and behavior fails.
