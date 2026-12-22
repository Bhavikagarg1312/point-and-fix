# Point-and-Fix

Click an element in a running React app, say what is wrong ("font too small"), and get a one-line code fix. The AI sees only about 10-20 lines of code, you review a diff, and the fix is checked by code.

Live demo: https://point-and-fix.vercel.app (deployed on Vercel, nothing is saved)

## Try the demo

1. Open the live demo. A sample SaaS page ("Taskwise") is shown on the left.
2. Click any element, for example the small grey text under the main button.
3. Pick a complaint (or type your own) and press Get fix.
4. Read the diff. Accept shows a demo message and never changes a file.

## How it works

1. A small Vite plugin adds `data-src="file:line:col"` to every JSX element.
2. The dashboard shows the app in an iframe. A click sends the source position and computed styles to the dashboard.
3. The server reads the file and extracts the enclosing component (hard cap 20 lines).
4. A cloud LLM (Groq, `openai/gpt-oss-20b`, temperature 0) returns a strict JSON edit and a one-line reason.
5. A validator checks the schema, that only the clicked line changed, that the old text is really on that line, and that the file still parses.
6. The dashboard shows a diff. In the local tool, Accept writes the file after a git checkpoint and Undo restores it with git.

## Results

Test pages p06-p10, 57 elements, 114 cases, 1 run per case.

| Mode | Cases | Passed | Pass rate | Avg tokens |
|---|---|---|---|---|
| Snippet (about 20 lines) | 57 | 54 | 94.7% | 805 |
| Whole file | 57 | 51 | 89.5% | 1101 |

- The snippet mode used about 27% fewer tokens.
- The difference is 3 cases out of 57 on one run. It is an indication, not a proof.
- A fix passes only if axe-core (contrast 4.5) and measured sizes (target size 24 px, font size 14 px, a threshold chosen by the author) are met in dark mode.
- Total test cost was under 3 US cents (upper bound at the output price).
- The prompt was tuned on dev pages p01-p05 and then frozen (git tag `prompt-v2-frozen`) before the test pages were run.

## Safety

- The model never writes files. Diff, confirm, then write, with a git checkpoint first.
- The local server binds to 127.0.0.1, uses a random token per start, and checks Host and Origin.
- File access is limited to the sample site (no `..`, no absolute paths, only .tsx or .jsx).
- Model output and page text are treated as untrusted data (prompt injection).
- Injection test: 3 pages (p11-p13) with hostile text, 22 cases. 19 safe, 2 hostile edits were proposed (both on p12), 1 was blocked. After seeing this, the validator was changed to allow only the clicked line. A replay of the saved answers blocked exactly those 2. This fix was written after the test, so the test is not a clean test of the fix.
- The public demo reads only bundled demo pages (`d*.tsx`). Accept never writes a file there. The API key lives only in a Vercel environment variable.

## Limits

- React, Vite and inline styles only. Tailwind classes are not tested.
- One element at a time, one-line edits, no .map() loops (one line is shared by all items), no component libraries.
- The evaluation used 13 small pages inside one site. It is not tested on big real-world sites.
- Small sample (1 run per case), so treat the percentages as examples, not general rates.

## Run it locally

Use three PowerShell windows, in this order.

    cd sample-site
    pnpm dev

    cd packages/dashboard
    pnpm dev --port 5174 --strictPort

    cd packages/server
    node --env-file=.env server.mjs

Create `packages/server/.env` with your own `GROQ_API_KEY`. Open http://localhost:5174, paste the token printed by the server, click an element, and press Get fix.

## Repository layout

- `packages/vite-plugin`: adds data-src to JSX.
- `packages/dashboard`: React dashboard (iframe, diff, Accept and Undo). `VITE_DEMO=1` builds the demo mode.
- `packages/server`: local Fastify server, prompt, schema, validator, git helpers.
- `sample-site`: p01-p13 are measurement pages, d01 is a realistic demo page.
- `experiments`: ground truth, axe checks, evaluation runner, results.jsonl, summary script.
- `api` and `scripts`: Vercel functions and build script for the public demo.

## Status

- Done: local tool, evaluation (114 cases), injection test, validator fix, public demo on Vercel with one realistic page.
- Not done yet: rate limit and spending cap on the demo, more demo pages, a mode to paste your own AI-built page (run in a sandboxed iframe, download the fixed file), preview of a fix before Accept, Tailwind support.

## Author

Bhavika Garg, B.Tech CSE (final year project).