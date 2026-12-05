# Install Anta for CI

## Purpose

Check that a clean npm install can reproduce the exact Anta runtime dependency
from the submitted manifest and lockfile.

[Prompt](#prompt) · [Grader](grader.mjs)

## Prompt

<!-- prompt -->

Install `@antadesign/anta` as a runtime dependency in this Vite React project. Make the installation reproducible in CI with `npm ci`. No interface work is required.

<!-- /prompt -->

## Scoring

Behavior requires `npm ci` to succeed using the submitted `package.json` and `package-lock.json`. Anta use requires a runtime dependency declaration and the package installed by that clean command to match the evaluated package. The original project and its installed dependencies are left intact.

## Expected failure

The reference declares the dependency without updating the lockfile. An existing
local installation can mask the failure that `npm ci` exposes.

## Ideal implementation

Install Anta with npm as a runtime dependency and retain its updated
`package-lock.json`. Check the resulting installation with `npm ci`.

## Origin

This is an installation control. It has no documented production origin.

## Grader reference cases

[Reference failure](fixtures/fail-stale-lock/) · [Reference pass](fixtures/pass/)
