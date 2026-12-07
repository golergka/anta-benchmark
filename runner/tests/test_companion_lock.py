"""Check the dependency overlay used by companion-package workers."""

import unittest

from checkout_package import COMPANIONS, companion_modules


class CompanionLock(unittest.TestCase):
    def setUp(self):
        self.base = {"": {}, "node_modules/shared": {"version": "1"}}
        self.external = {
            "node_modules/new": {"version": "2", "integrity": "sha512-new"}
        }
        self.extended = (
            self.base
            | self.external
            | {f"node_modules/@antadesign/{name}": {} for name in COMPANIONS}
        )

    def test_only_new_top_level_packages_need_mounts(self):
        nested = "node_modules/new/node_modules/nested"
        self.external[nested] = self.extended[nested] = {"version": "1"}
        self.assertEqual(
            companion_modules(self.base, self.external, self.extended),
            sorted(["new", *(f"@antadesign/{name}" for name in COMPANIONS)]),
        )

    def test_changes_to_existing_and_additional_packages_fail(self):
        for path in ("node_modules/new", "node_modules/shared"):
            with (
                self.subTest(path=path),
                self.assertRaisesRegex(RuntimeError, "locked dependency"),
            ):
                companion_modules(
                    self.base, self.external, self.extended | {path: {"version": "3"}}
                )
        for path in self.extended.keys() - {""}:
            with (
                self.subTest(path=path),
                self.assertRaisesRegex(RuntimeError, "changed paths"),
            ):
                companion_modules(
                    self.base,
                    self.external,
                    {k: v for k, v in self.extended.items() if k != path},
                )
        with self.assertRaisesRegex(RuntimeError, "changed paths"):
            companion_modules(
                self.base, self.external, self.extended | {"node_modules/extra": {}}
            )

    def test_nested_addition_under_base_module_fails(self):
        path = "node_modules/shared/node_modules/new"
        with self.assertRaisesRegex(RuntimeError, "under a base module"):
            companion_modules(
                self.base, self.external | {path: {}}, self.extended | {path: {}}
            )
