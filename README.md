# Shim Shimma! (`shimshimma.github.io`)

> **[AWS Amplify Your Ideas Hackathon Entry](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)** &bull; Live Site: **[shimshimma.github.io](https://shimshimma.github.io)** &bull; Core MCP Server: **[github.com/shimshimma/shimshimma](https://github.com/shimshimma/shimshimma)**

**Your own private personal server for amazing AI chat features.** Introducing the Shim — add super powers to your chats.

This repository hosts the static **Shim Shimma** explainer site:

- **`index.html`** — Six illustrated horizontal panels covering the cover banner, external libraries handshake, secret keepers, cross-chat mailman, Easy to Use / Easy to Make, and what Shim Shimma provides (Connector, Run History, Shim Controls) with a **Deploy to Amplify** CTA.
- **`shims-as-ai-bridge.html`** — Deep dive: *Using an MCP server to delegate AI calls to chat LLMs* (with the switchboard diagram, hackathon aside dialog, OpenAI disguise illustration, CPU-friendly tool examples, and postscript note).
- **`deploy.html`** — Step-by-step **Deploy to AWS Amplify Gen 3** guide with console URLs, secrets CLI, `curl` checks, Cognito RBAC commands, and client connection screenshots.
- **`how-it-works.html`** — Standalone diagram page for the MCP AI bridge flow.

## Deploy to GitHub Pages

This repo ships ready for zero-build **GitHub Pages** deployment:

1. Push this repository to GitHub on branch `main`.
2. In your GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy-pages.yml` automatically stages only the static site files (`.html`, `styles.css`, `favicon.*`, `assets/`, and `.nojekyll`) and publishes them to GitHub Pages on every push to `main`.

> Prefer branch-based GitHub Pages instead? That works too — `.nojekyll` is included at the repository root and all asset paths are relative.

## Local Preview

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

## Repository Structure

- `index.html`, `shims-as-ai-bridge.html`, `how-it-works.html`, `deploy.html` — Static HTML pages.
- `styles.css` — Shared responsive styling (no JavaScript build step required).
- `assets/` — Optimized WebP + PNG/JPG fallback comic/diagram illustrations for all active pages.
- `assets/connect/` — Client setup screenshots (WebP + PNG) for Gemini, Muse, OAuth sign-in, Claude, and AWS Quick.
- `favicon.svg` & `favicon.ico` — Shim wedge site icons.
- `.github/workflows/deploy-pages.yml` — Automated GitHub Pages deployment workflow.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages.
- `server.js` & `package.json` — Optional local static preview server (Express).

## License

Open source under **`MITNC-1.0`**.
