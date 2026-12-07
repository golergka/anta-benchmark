"""One sample to exercise the benchmark infrastructure."""

import re
import subprocess
import traceback

from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import CORRECT, INCORRECT, Score, accuracy, scorer

from grading import output_text
from workspace import docker, isolated_codex

SSR = """
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  cacheDir: '/tmp/anta-smoke-vite',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, ws: false },
  ssr: { noExternal: ['@antadesign/anta'] },
})
try {
  await server.ssrLoadModule('/smoke.mjs')
} finally {
  await server.close()
}
"""


def verify(
    container, _sample_id=None, _sample_input=None, _baseline=None, *, context_level=0
):
    try:
        result = docker(
            "exec",
            container,
            "node",
            "--input-type=module",
            "-e",
            SSR,
            timeout=10,
            check=False,
        )
    except subprocess.TimeoutExpired as error:
        return {
            "passed": False,
            "explanation": "smoke.mjs did not finish in time.",
            "diagnostics": {
                "traceback": traceback.format_exc(),
                "stdout": output_text(error.stdout),
                "stderr": output_text(error.stderr),
            },
        }
    if result.returncode in {125, 126, 127}:
        result.check_returncode()
    passed = result.returncode == 0 and bool(
        re.fullmatch(
            r"<a-button(?: [^>]*)?><a-button-label>Anta smoke</a-button-label></a-button>",
            result.stdout.strip(),
        )
    )
    return {
        "passed": passed,
        "explanation": (
            "The smoke script printed the Anta button with the label “Anta smoke”."
            if passed
            else "The smoke script must print an Anta button with the label “Anta smoke”."
        ),
        "diagnostics": {"stdout": result.stdout, "stderr": result.stderr},
    }


@scorer(metrics=[accuracy()])
def smoke_score():
    async def score(state, target):
        result = state.metadata["verification"]
        return Score(
            value=CORRECT if result["passed"] else INCORRECT,
            explanation=result["explanation"],
        )

    return score


@task
def anta_smoke(agent_model: str | None = None):
    return Task(
        dataset=[
            Sample(
                id="anta-package-smoke",
                input=(
                    "Create only smoke.mjs. Import Button from @antadesign/anta. "
                    "Use React's createElement and renderToStaticMarkup to render Button "
                    "with the label Anta smoke, then print the markup with console.log. "
                    "The grader runs Vite SSR. No build or browser launch is needed."
                ),
            )
        ],
        solver=isolated_codex(agent_model, verify),
        scorer=smoke_score(),
    )
