# Publish and view benchmark results

Inspect writes logs under `runner/logs/` by default. Coloph writes model
records under `runner/agent-runs/`. Keep these files and the built app
artifacts until publication completes.

## Publish completed runs

Set `ANTA_HF_SPACE` to the public Hugging Face Static HTML Space ID. Set
`HF_TOKEN` to a token with write access to that Space. Use `runner/.env` for
these settings.

The runner publishes logs with a result for every planned sample. It keeps
incomplete logs locally for retry. To publish a completed log manually:

```sh
uv run --locked python publish.py logs/run-id/your-run.eval
```

Coloph Agent Inspect publishes the Inspect log to the public Space. Anta adds
built apps and source browsers and updates their links. Raw Codex
sessions are included by default and can contain sensitive prompts or tool
output. Use `--exclude-sessions` for a manual publication without raw
sessions. That option creates a separate publication for the same log. Use
`--refresh-index` to update the published run list.

## View active runs privately

The private viewer reads Inspect logs from a private Hugging Face bucket. Its
Space must also remain private. Set up a separate Docker Space using the
[live viewer files](../../../../runner/live-viewer/README.md). Check plan and
storage costs before provision. [Hugging Face Spaces](https://huggingface.co/docs/hub/spaces-overview) · [Storage pricing](https://huggingface.co/pricing#storage)

1. Create a private bucket and private Docker Space.
2. Give the runner token read and write access to the bucket and read access
   to the Space. Set `ANTA_HF_LIVE_TOKEN` to use a separate token.
3. In the Space, set its `HF_TOKEN` secret to a token with read access to the
   bucket. Set `INSPECT_LOG_DIR` to the bucket log path.
4. In `runner/.env`, set `ANTA_HF_LIVE_LOG_DIR` to the same path. Set
   `ANTA_HF_LIVE_SPACE` to the private Space ID.

The viewer shows transcripts as plain text. Open the Space in a top-level
tab. Inspect blocks embedding. Use authenticated Space access and keep
credentials out of URLs.
