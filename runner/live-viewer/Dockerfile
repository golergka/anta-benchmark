# Deploy the Coloph Inspect viewer behind the private Space edge.
FROM python:3.12-slim

RUN apt-get update && apt-get install -y --no-install-recommends nginx \
    && rm -rf /var/lib/apt/lists/* \
    && pip install --no-cache-dir 'coloph-agent-inspect[publish] @ https://github.com/golergka/coloph-agent-inspect/releases/download/v0.1.7/coloph_agent_inspect-0.1.7-py3-none-any.whl'

EXPOSE 7860
CMD ["python", "-m", "coloph_agent_inspect.live_viewer"]
