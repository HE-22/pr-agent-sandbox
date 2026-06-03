# pr-agent-sandbox

A throwaway web app used to exercise the Autosana **PR agent** end to end
(webhook -> worker-dev -> E2B sandbox -> PR comment).

It is intentionally tiny: a fake login screen and a dashboard, just enough
real code for the agent to reason about when you ask it questions on a PR
(for example "which flows touch the login screen?").

## What is here

- `index.html` / `src/styles.css` / `src/app.js` — a mock login + dashboard flow.

## How it is used

See the setup guide in the Autosana backend repo:
`backend/docs/pr-agent-local-testing.md`.

The short version: open a PR, comment `@autosana <question>`, and watch the
agent reply. This repo is the target; the agent runs locally via worker-dev.
