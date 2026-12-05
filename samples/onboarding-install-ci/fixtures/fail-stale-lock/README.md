# Fixture setup

The fixture harness installs Anta in `dependencies` but restores the previous `package-lock.json`. The manifest and lockfile disagree, so a clean `npm ci` fails.
