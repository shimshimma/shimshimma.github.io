# Shim Shimma! (`shimshimma.github.io`)

> **[AWS Amplify Your Ideas Hackathon Entry](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)** &bull; Live Site: **[shimshimma.github.io](https://shimshimma.github.io)** &bull; Core MCP Server: **[github.com/shimshimma/shimshimma](https://github.com/shimshimma/shimshimma)**

**Not an agent. Not a skill. Just a very friendly orange doorstop wedge built to help your AI chats stop hitting walls.**

**Shim Shimma** is an open-source, self-hosted **[Model Context Protocol (MCP)](https://modelcontextprotocol.io/)** server that deploys onto **[AWS Amplify Gen 3](https://aws.amazon.com/amplify/)**. This repository hosts the complete illustrated explainer site (`index.html`), the step-by-step Amplify deployment guide (`deploy.html`), and this full Markdown edition containing every comic page, inline section, deployment step, client screenshot, and screen-reader alt-text description.

## Contents

- [Illustrated Comic & Explainer](#illustrated-comic--explainer)
  - [Cover — Meet the Shim!](#cover--meet-the-shim)
  - [Page 1 — Chat Assistants Can't Do Everything!](#page-1--chat-assistants-cant-do-everything)
  - [How It Works](#how-it-works)
  - [Page 3 — Bring in the AWS Squad!](#page-3--bring-in-the-aws-squad)
  - [Page 4 — AWS Quick & Polly!](#page-4--aws-quick--polly)
  - [Page 5 — Bring in More Models!](#page-5--bring-in-more-models)
  - [Chat Mailman — Help Your Chats Talk to Each Other!](#chat-mailman--help-your-chats-talk-to-each-other)
  - [Page 6 — New Shims to the Rescue!](#page-6--new-shims-to-the-rescue)
  - [Shimmy (AI Studio Shim Lab)](#shimmy-ai-studio-shim-lab)
  - [What Does Shim Shimma Provide?](#what-does-shim-shimma-provide)
  - [Why AWS Amplify](#why-aws-amplify)
  - [Page 7 — Finale: Deploy on Amplify!](#page-7--finale-deploy-on-amplify)
- [Deploy Shim Shimma to AWS Amplify](#deploy-shim-shimma-to-aws-amplify)
  - [Deploying Your Clients](#deploying-your-clients)
- [Repository Structure](#repository-structure)
- [License](#license)

---

## Illustrated Comic & Explainer

### Cover — Meet the Shim!

![Vintage 10-cent No. 1 comic book cover titled 'SHIM SHIMMA!' with top-right lettering reading 'AWS AMPLIFY YOUR IDEAS HACKATHON ENTRY' and a red ribbon proclaiming 'NOT AN AGENT! NOT A SKILL! HERE TO HELP YOUR CHATS!' Front and center in a golden sunburst waves Shim: an absurdly earnest bright-orange ribbed doorstop wedge wearing white cartoon gloves and blue sneakers, flagged by a giant red arrow reading 'INTRODUCING THE SHIM!' A yellow bottom plaque delivers the elevator pitch: 'SHIMS ARE COOL MISSING FEATURES THAT SIT OUTSIDE YOUR CHAT SANDBOX BUILT TO HELP ADD SUPER POWERS TO YOUR CONVERSATIONS.' Think of it as the friendliest piece of hardware ever hired to hold a door open for your AI.](assets/comic/00-cover.jpg)

### Page 1 — Chat Assistants Can't Do Everything!

![Vintage two-panel comic page titled 'CHAT ASSISTANTS CAN'T DO EVERYTHING!' Upper panel: labeled coral Claude, cobalt Gemini, and purple Muse sit together inside a walled brick sandbox staring wistfully up at five floating daydream clouds packed with tiny doodles. Above Claude: 'I WISH I COULD MAKE IMAGES!' (paintbrush and picture) and 'I WISH I HAD A KNOWLEDGE BASE!' (open book). Above Gemini: 'I WISH I COULD RUN YOUR FAVORITE PYTHON LIBRARY!' (snake and brackets) and 'I WISH I COULD SPEAK IN BULGARIAN!' (musical speech notes). Above Muse: 'I WISH I COULD UPLOAD TO YOUTUBE!' (video play screen). Lower panel: cheerful bright-orange doorstop wedge Shim—wearing blue sneakers and white gloves—steps happily through an open sunlit doorway into the sandbox waving warmly: 'I AM HERE TO HELP!' as Claude, Gemini, and Muse all perk up grinning.](assets/comic/01-sandboxes.jpg)

### How It Works

**Shim Shimma** is a personal [MCP server](https://modelcontextprotocol.io/) for your AI chats. It lets you run snippets of code you control (**Shims**) to add the missing features you crave to chats, skills, and flows on [Gemini](https://gemini.google.com/), [Claude](https://claude.ai/), Muse, or [AWS Quick](https://aws.amazon.com/quick/).

To me, personal AI assistants that give you a free portable computer are fascinating. You can do a ton of interesting stuff sitting at the Costco food court, until you hit a gap and have to do a million manual steps or wait until you're back at your desk for one little task. Most personal AI assistants let you bridge those gaps by connecting to [MCP servers](https://modelcontextprotocol.io/) via [**Connectors**](#deploying-your-clients).

> **Example**
>
> On my free-tier Gemini Agent, I click **Customize → Connectors → Custom**, paste my `/api/mcp` URL (or connect directly in chat where supported), and sign in with OAuth via [AWS Cognito](https://aws.amazon.com/cognito/).
>
> That's it. Now I can say:
>
> - "Shim, create me a 10-second clip on Muse about the joys of life." — **`Delegate Shim`**
> - "Shim, do a text-to-speech MP3 in Bulgarian for 'Where are the keys to my bimma?'" — **`Polly Shim`**
>
> And bom shaka lacka! A movie clip and an MP3 file for me to use, where I couldn't before. Almost like magic. Better features lead to better conversations.

See [client connector screenshots](#deploying-your-clients) (Gemini, Muse, Claude, AWS Quick) or explore the [Shim Shimma source on GitHub](https://github.com/shimshimma/shimshimma).

### Page 3 — Bring in the AWS Squad!

![Vintage comic page titled 'BRING IN THE AWS SQUAD!' with yellow subtitle 'OPEN ONE DOOR TO COOL CLOUD FEATURES FROM AWS!' Inside a keyhole-shaped top inset, grinning orange wedge Shim pulls open twin wooden archway doors labeled 'AWS CLOUD' on the left and 'COOL FEATURES' on the right, shouting joyfully: 'HEY! HAVE YOU SEEN ALL THE COOL FEATURES YOU CAN ADD FROM AWS?!' Below, massive courtyard doors swing wide onto a three-tier sunlit arena introducing the entire AWS Squad with crisp ribbon nameplates. Upper balcony tier: four matching friendly titans—DNA double-helix Strands Agents, silvery-blue glowing-sun-core robot Agent Core, lavender-purple brain-headed SageMaker, and smiling open-book Knowledge Base with a glowing teal circuit-brain above its pages. Middle colonnade tier: five waving AWS buddies—blue magnifying-glass OpenSearch, orange Greek-letter Lambda, pink branching-node Step Functions, teal studio-mic Transcribe, and turquoise eye-lens Rekognition. Foreground tier: magenta hexagon AWS Quick, Claude, Gemini, Muse, and chunky golden-orange triangular-A buddy AWS Amplify, announcing: 'HI, I AM AWS AMPLIFY! I HOST YOUR SHIM SERVER SO ANY CHAT CAN CALL THE WHOLE AWS SQUAD!' One permanent HTTPS MCP server, zero Kubernetes therapy bills.](assets/comic/03-aws-squad.jpg)

### Page 4 — AWS Quick & Polly!

![Flowchart-shaped vintage comic page titled 'AWS QUICK & POLLY!' connected by dashed arrows like a very polite diagram come to life. First node: magenta hexagon AWS Quick points at branching flowcharts and says: 'I AM AWS QUICK! I HELP YOU SEE THINGS IN FLOWS — TURN MESSY TASKS INTO VISUAL STEPS!' Second node: orange wedge Shim flourishes a hand ('Ta-da!') beside a retro microphone to introduce Polly, an emerald-teal cartoon parrot sporting audio-waveform chest feathers: 'AND MEET POLLY!' Third burst node: Polly spreads its wings and squawks joyfully into the mic: 'SQUAWK! I AM POLLY! TEXT TO SPEECH! I CAN HELP YOU TALK — HAND ME ANY SCRIPT!' Bottom strip: Claude hands over a page labeled 'SCRIPT', Polly belts out a soaring 'TRAA-LAA!!' surrounded by floating music notes, and purple Muse leaps for joy: 'NOW MY MOVIES HAVE A REAL VOICE!'](assets/comic/04-quick-and-polly.jpg)

### Page 5 — Bring in More Models!

![Vintage stage-show comic page titled 'BRING IN MORE MODELS!' Beneath red velvet curtains and falling confetti, blue geodesic circuit-brain Bedrock—dressed like the smoothest emcee in cloud computing in a plaid blazer and red bowtie—gestures toward ten ridiculously adorable pet-friend models arranged in two neat rows with ribbon nameplates: starry puppy OpenAI Astra, bookish fox Claude Fable, golden retriever Amazon Ergo, tiny goggled terrier Grok, fluffy kitten Kimi, yellow chick GLM, striped tabby Stability, cheerful blue whale DeepSeek, wide-eyed bunny Gwen, and bandana pup Mistral. Bedrock announces: 'HI, I'M BEDROCK! NEED MORE FRIENDS? MEET MY CUTE MODEL BUDDIES!' Bottom-left diamond panel: cobalt-blue Gemini gasps in delight beside Shim: 'WOAH, I CAN EVEN DO WORK WHEN MY USAGE RUNS OUT!' Bottom-right diamond panel: a vintage plug-and-cable switchboard mascot labeled 'OPENROUTER' waves cheerfully from a doorway ('I'M ALSO AVAILABLE TOO!') alongside two green-accented puppies labeled 'NVIDIA MODELS.' Rate limits just met their kryptonite.](assets/comic/05-bedrock-buddies.jpg)

### Chat Mailman — Help Your Chats Talk to Each Other!

![Vintage three-panel comic page titled 'HELP YOUR CHATS TALK TO EACH OTHER!' Upper-left panel: cheerful orange doorstop wedge Shim—wearing a cute vintage blue mailman cap and a leather mailbag overflowing with stamped envelopes—trots along a winding dotted route connecting three mailboxes labeled 'CLAUDE', 'GEMINI', and 'MUSE', announcing: 'I'M YOUR CHAT MAILMAN! I CARRY MESSAGES & FILES BETWEEN DIFFERENT CLIENTS!' Upper-right panel: mailman Shim tips his cap while coordinating a handoff of envelopes marked 'SCRIPT' and 'SONG' (with music notes) between coral Claude, cobalt Gemini ('GOT CLAUDE'S SCRIPT!'), and purple Muse ('AND GEMINI'S SONG!'). Bottom panel: mailman Shim waves triumphantly while Claude, Gemini, and Muse toss stamped envelopes into falling confetti above a yellow ribbon plaque reading: 'ONE SHIM MAILMAN CONNECTS ALL YOUR CHAT CLIENTS SO THEY CAN TEAM UP!'](assets/comic/05b-mailman.jpg)

### Page 6 — New Shims to the Rescue!

![Vintage three-panel comic page titled 'NEW SHIMS TO THE RESCUE!' Upper panel: cheerful orange wedge Shim stands beside a glowing golden shield-and-keyhole badge labeled 'OAUTH' guarding a locked 'SECRETS' vault box while smiling coral Claude and blue Gemini each hold up permission papers labeled 'SLIPS', as Shim explains: 'CONNECT YOUR APIs WITHOUT LEAKING SECRETS! SHIMS USE OAUTH GROUPS TO MAKE SURE THEY'RE ABLE TO DO STUFF!' Middle diagonal lightning-split panel captioned 'ADD YOUR OWN LIBRARIES AND COMBINE FEATURES TO BUILD NEW SHIMS!': on the left conveyor track marked 'API + AI + LIBRARY', Shim snaps together a green 'API' block, a blue 'AI' block, and a red 'LIBRARY' block; on the right conveyor track marked 'API + AI' and 'JUST A LIBRARY!', Shim and goggled golden Labrador Retriever Shimmy assemble a purple-and-orange 'API +' block onto blue 'API' and magenta 'AI' blocks while Shimmy places a green 'LIBRARY' toolbox block. Bottom burst panel: five sparkling multi-colored shims—a teal wedge, purple hexagon, yellow hexagon, coral-pink wedge, and green pentagon—bounce and wave beside chunky golden-orange AWS Amplify and waving lab-coated Shimmy beneath a speech bubble reading: 'DIFFERENT SHIMS, DIFFERENT SUPERPOWERS!'](assets/comic/06-new-shims.jpg)

### Shimmy (AI Studio Shim Lab)

![Vintage four-color newsprint comic portrait of Shimmy, the AI Studio Shim Lab mascot—a cheerful golden Labrador Retriever wearing retro cyan-tinted lab goggles pushed up onto his forehead, a crisp white lab coat, and a bright-orange neckerchief, grinning tongue-out while proudly holding up a tiny stepped orange wedge shim like a fresh workshop prototype.](assets/shimmy-lab.jpg)

Prototype and test custom shims in [AI Studio](https://aistudio.google.com/) before deploying to [AWS Amplify](https://aws.amazon.com/amplify/). Combine an OAuth-scoped API, an AI model, and external libraries—or wrap a library on its own.

1. Pick an API, model, or library.
2. Define inputs, outputs, and required [permissions](https://github.com/shimshimma/shimshimma/blob/main/docs/auth-and-database.md), then test calls interactively.
3. [Deploy the shim to Amplify](#deploy-shim-shimma-to-aws-amplify) so connected [MCP](https://modelcontextprotocol.io/) clients can invoke it.

### What Does Shim Shimma Provide?

![Vintage three-panel comic page titled 'WHAT DOES SHIM SHIMMA PROVIDE?' with red subtitle ribbon reading: 'IT'S A CONNECTOR — MAKES ALL THE SHIM WORK HAPPEN!' Upper-left panel: orange wedge Shim runs a retro mission-control switchboard routing glowing arrows between coral Claude, cobalt Gemini, purple Muse, three tiny colorful shims (teal, yellow, green), and a tidy 'S3 FILES' cabinet, explaining: 'IT'S A CONNECTOR! IT RUNS YOUR TASKS, COORDINATES FLOWS & HANDLES FILE STORAGE!' Upper-right panel: chunky golden-orange AWS Amplify points at a 'RUN HISTORY' wall board lined with green checkmarks while goggled golden Labrador Retriever Shimmy wags happily: 'SEE ALL YOUR RUNS & HISTORY IN ONE PLACE!' Bottom control-desk panel: Shim flips big 'ON' and 'OFF' toggle switches on a 'SHIMS' console beside 'UPLOAD' and 'DOWNLOAD' buttons and a golden keyhole 'PERMISSIONS' shield while five colorful shims cheer around the desk, above a yellow ribbon banner reading: 'ENABLE, DISABLE, UPLOAD, DOWNLOAD & SET SHIM PERMISSIONS—MADE EASY!'](assets/comic/06b-connector.jpg)

### Why AWS Amplify

![Vintage four-color newsprint comic illustration of chunky golden-orange triangular-A robot buddy AWS Amplify on the left and stepped bright-orange wedge mascot Shim wearing white cartoon gloves on the right leaning in for a celebratory handshake framed by black ink motion lines and golden sparkles—symbolizing hassle-free Amplify Gen 3 cloud hosting meeting personal MCP superpowers.](assets/why-amplify-handshake.jpg)

It's actually super super hard to find an easy-to-deploy [MCP server](https://modelcontextprotocol.io/) infrastructure that is free, has storage, a generous database, and is secure.

**Key hosting requirements:** `Free tier` &bull; `Object storage` &bull; `Generous Postgres` &bull; `Built-in OAuth`

| Platform | Catch / Notes |
| --- | --- |
| **[Google AI Studio](https://aistudio.google.com/) / GCP** (`Paid GCS · 1 MB Firestore`) | I love Google AI Studio, but [GCS storage](https://cloud.google.com/storage) access is paid [Cloud Run](https://cloud.google.com/run) tier only, and [Firestore](https://firebase.google.com/docs/firestore) only has a 1 megabyte limit on files, making it not work great for multimedia inputs. I'm also a bit worried deploying anything on Google that might lead me to lose my 20-year-old account, even though I know this is silly. |
| **[Vercel](https://vercel.com/)** (`Postgres retired`) | Vercel just retired their Postgres database support, whereas Amplify gives you a pretty enormous one. |
| **[Cloudflare Workers](https://workers.cloudflare.com/)** (`500 MB DB · free Workers AI`) | Cloudflare Workers is perhaps the closest other option for me, with a smaller 500 meg database. But with good access and their [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/) was the actual free AI I could get working. |

> **Why Amplify Gen 3**
>
> Overall deploying an MCP server on [Amplify](https://aws.amazon.com/amplify/) was actually pretty flawless. The command-based [AWS CLI tool](https://aws.amazon.com/cli/) makes it really easy to set up and put together all the infrastructure, and AWS is a powerhouse that has been around forever with a zillion familiar tools for me. [Gen 3](https://docs.aws.amazon.com/amplify/) ticks all the boxes.

Read the full guide below or at **[deploy.html](deploy.html)**.

### Page 7 — Finale: Deploy on Amplify!

![Borderless fireworks-and-confetti vintage comic finale spread starring giant foreground hero Shim waving enthusiastically with both white-gloved hands beneath a jagged speech burst reading: 'READY TO TRY? DEPLOY YOUR OWN SHIM SHIMMA ON AMPLIFY!' Behind Shim across a sunlit stone courtyard, the entire cast returns label-free: along the upper balcony stand the four matching titans—red-and-blue DNA double-helix Strands Agents, silvery-blue glowing-sun-core robot Agent Core, lavender-purple brain-headed SageMaker, and smiling open-book Knowledge Base with a glowing teal circuit-brain above its pages; in the left courtyard group wave coral Claude, cobalt Gemini, purple Muse, chunky golden-orange AWS Amplify, and goggled golden Labrador Retriever Shimmy holding a tiny orange shim; in the right courtyard group gather magenta hexagon AWS Quick, emerald-teal parrot Polly, blue circuit-brain Bedrock in a red bowtie, blue magnifying-glass OpenSearch, pink branching-nodes Step Functions, teal studio-mic Transcribe, and turquoise eye-lens Rekognition. Festive bottom ribbon banner: 'SHIM SHIMMA, HERE TO HELP YOU SHIM IT UP!'](assets/comic/07-finale.jpg)

---

## Deploy Shim Shimma to AWS Amplify

Full web guide: **[deploy.html](deploy.html)** &bull; One-click console launch: **[Deploy on AWS Amplify →](https://console.aws.amazon.com/amplify/home#/deploy?repo=https://github.com/shimshimma/shimshimma)** &bull; Source repo: **`https://github.com/shimshimma/shimshimma`**

Use a desktop AI agent for this. Configuring Cognito OAuth, IAM permissions, S3, and server secrets by hand is error-prone and slow.

> [!WARNING]
> **Do not use a corporate AWS account.** This creates Cognito user pools, OAuth clients, IAM roles, S3 buckets, and secrets. Use a personal account from [aws.amazon.com/free](https://aws.amazon.com/free/).

### 1. AWS account & local `aws login`

Create a personal account at [aws.amazon.com/free](https://aws.amazon.com/free/). Target is **AWS Amplify Gen 3 only** (`amplify.jsonc` + `aws amplifygen3`)—do not mix with Gen 2 (`npx ampx`) or Gen 1 (`amplify push`).

Requires **Node.js ≥ 22** (22.12+ recommended) and latest **AWS CLI v2**:

```bash
aws login
aws amplifygen3 app list
```

### 2. Point an AI agent at the repo docs

One-click deploy gives you the chat bridge and built-in tools like browser website recording. For full Cognito OAuth, S3/Bedrock integrations, and secrets, clone the repo and use a desktop agent (tested on **Codex free tier** and **Antigravity**).

- [`docs/deploy-amplify.md`](https://github.com/shimshimma/shimshimma/blob/main/docs/deploy-amplify.md) — Amplify Gen 3 install, fork retargeting (`npm run configure`), S3 & Bedrock integrations, secrets, verification.
- [`docs/auth-and-database.md`](https://github.com/shimshimma/shimshimma/blob/main/docs/auth-and-database.md) — Cognito Hosted UI OAuth, callback/sign-out URLs, Cognito groups, Postgres `shim_permissions`.
- [`docs/SECURITY.md`](https://github.com/shimshimma/shimshimma/blob/main/docs/SECURITY.md) & [`AGENTS.md`](https://github.com/shimshimma/shimshimma/blob/main/AGENTS.md) — Secret handling and agent rules (never commit `.env*` or `.secrets/`).

Prompt:

> Read `AGENTS.md`, `docs/deploy-amplify.md`, `docs/auth-and-database.md`, and `docs/SECURITY.md`. Deploy this fork to AWS Amplify Gen 3 in my active `aws login` account, wire up Cognito OAuth callbacks, S3, and Bedrock, guide me through setting secrets with `--secret` without printing values, and verify `/health`, OAuth metadata, and `/api/mcp`.

### 3. AWS console URLs & manual secrets

- **Amplify Apps (hosting, domains, logs, Secrets UI):** [console.aws.amazon.com/amplify/apps](https://console.aws.amazon.com/amplify/apps)
- **Cognito User Pools (users, groups, callbacks):** [console.aws.amazon.com/cognito/v2/idp/user-pools](https://console.aws.amazon.com/cognito/v2/idp/user-pools) — Callback: `https://<your-origin>/api/mcp/oauth/cognito/callback`; Sign-out: `https://<your-origin>/`.
- **S3 Buckets (encryption, CORS):** [s3.console.aws.amazon.com/s3/buckets](https://s3.console.aws.amazon.com/s3/buckets)
- **Bedrock Console (invoke Marketplace models once in Playground):** [console.aws.amazon.com/bedrock/home](https://console.aws.amazon.com/bedrock/home)

**UI:** [console.aws.amazon.com/amplify/apps](https://console.aws.amazon.com/amplify/apps) → **Secrets** / **Environment variables** → edit keys → redeploy.

**CLI:**

```bash
# Plaintext variable
aws amplifygen3 var set AMPLIFY_APP_ORIGIN https://<your-app>.amplifyapp.com -e production

# Secret value (ALWAYS pass --secret so you don't downgrade it to plaintext!)
aws amplifygen3 var set OPERATOR_SESSION_SECRET --secret -e production

# Redeploy so updated variables and secrets take effect
aws amplifygen3 deploy -e production
```

Omitting `--secret` on an existing secret silently downgrades it to plaintext. Changes apply on the next deploy. Never commit `.env*`, `.secrets/`, `amplify.local.json`, or `.amplify/`.

### 4. Test the deployment

Pre-deploy:

```bash
npm run lint:rules
npm run verify
```

Post-deploy (replace `<your-amplify-domain>`, e.g. `main.d12345678.amplifyapp.com`):

```bash
# 1. Health check
curl -sSI https://<your-amplify-domain>/health

# 2. OAuth metadata endpoints
curl -sf https://<your-amplify-domain>/.well-known/oauth-protected-resource
curl -sf https://<your-amplify-domain>/.well-known/oauth-authorization-server

# 3. MCP JSON-RPC initialize check
curl -sf -X POST https://<your-amplify-domain>/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc": "2.0", "method": "initialize", "params": {}, "id": 1}'
```

Sign in at `https://<your-amplify-domain>/studio`, connect `https://<your-amplify-domain>/api/mcp` in an MCP client, and test a free shim before protected/paid shims.

### 5. Permissions & Cognito groups

**Cognito** = authentication (identity). **Postgres** = authorization (allowed shims).

Cognito groups map to rows in `public.oauth_principals`:

- `shim-viewer` — read-only baseline
- `shim-free` — free-tier shims
- `shim-paid` — paid-tier shims
- `shim-protected` — protected/sensitive shims
- `shim-admin` — full `/studio` access, authoring, and admin actions

Manage in [Cognito User Pools](https://console.aws.amazon.com/cognito/v2/idp/user-pools) (**Users** / **Groups**) or via CLI (converts expiring `FORCE_CHANGE_PASSWORD` to `CONFIRMED`):

```bash
# 1. Create the RBAC group (repeat for shim-viewer, shim-free, shim-paid, shim-protected as needed)
aws cognito-idp create-group \
  --user-pool-id <USER_POOL_ID> \
  --region us-east-1 \
  --group-name shim-admin

# 2. Create the OAuth user (--message-action SUPPRESS skips sending a temp-password email)
aws cognito-idp admin-create-user \
  --user-pool-id <USER_POOL_ID> \
  --region us-east-1 \
  --username <user@example.com> \
  --user-attributes Name=email,Value=<user@example.com> Name=email_verified,Value=true \
  --message-action SUPPRESS

# 3. Assign the user to a group
aws cognito-idp admin-add-user-to-group \
  --user-pool-id <USER_POOL_ID> \
  --region us-east-1 \
  --username <user@example.com> \
  --group-name shim-admin

# 4. Change the temporary password to a permanent (non-temporary) password
aws cognito-idp admin-set-user-password \
  --user-pool-id <USER_POOL_ID> \
  --region us-east-1 \
  --username <user@example.com> \
  --password '<STRONG_PASSWORD>' \
  --permanent

# 5. Verify UserStatus is CONFIRMED (and look up UUID Username if assigned)
aws cognito-idp list-users \
  --user-pool-id <USER_POOL_ID> \
  --region us-east-1
```

Single-quote the password so characters like `!` or `$` stay literal (default policy: 8+ chars with upper, lower, number, symbol).

Per-shim rules (`access_class`, `min_role`, `paid_min_role`, `allow_anonymous`, `required_scopes`) live in `public.shim_permissions`. Edit via `/studio` as `shim-admin`, or see [`docs/auth-and-database.md`](https://github.com/shimshimma/shimshimma/blob/main/docs/auth-and-database.md).

### Deploying Your Clients

Endpoint format: `https://<your-app>.amplifyapp.com/api/mcp`. Authenticate via OAuth in each client.

#### Google Gemini

**Customize → Connectors → Custom** → paste your `/api/mcp` URL → **Next**.

![Google Gemini 'Connect to an MCP server' dialog with https://shim.amplify.app/api/mcp entered in the MCP Server URL field, the custom Connected Apps notice below, and Cancel and Next buttons.](assets/connect/gemini-mcp.png)

#### Muse

Send `connect to the shim connector at https://<your-app>.amplifyapp.com/api/mcp` in chat → click **Connect**.

![Muse chat conversation showing the user prompt 'connect to the shim connector at https://shim.amplify.app/api/mcp' and Muse replying that it found the OAuth-protected MCP server with scope mcp:tools, followed by an inline Shim Connector card.](assets/connect/muse-chat.png)

![Close-up of the inline Muse 'Shim Connector' card with a plug icon and a prominent Connect button.](assets/connect/muse-connect-card.png)

#### OAuth sign-in

Every client redirects to Shim Shimma consent → Cognito sign-in. Group permissions apply automatically.

![Shim Shimma 'Connect Claude' OAuth consent screen showing the Assistant profile field set to 'claude', an Amazon Cognito permissions notice, Cancel and Continue to sign in buttons, and the return destination https://claude.ai/api/mcp/auth_callback.](assets/connect/oauth-signin.png)

#### Claude

**Connectors → Add ▾ → Add custom connector** → paste Server URL → complete OAuth.

![Claude Connectors toolbar dropdown showing Upload plugin, Add custom connector (highlighted), Create a plugin, Create with Claude, and Add marketplace.](assets/connect/claude-menu.png)

![Claude 'Add custom connector' modal with Server URL set to https://shim.amplify.app/api/mcp.](assets/connect/claude-url.png)

#### AWS Quick

**Create ▾ → Cloud connector** → complete OAuth. Status switches to **Amplify Shim — Connected** while tools sync.

![AWS Quick Create button menu with the Cloud connector option open and a purple toggle switch visible below.](assets/connect/aws-quick-create.png)

![AWS Quick confirmation banner reading: 'Amplify Shim Connected. Sign-in complete. Your new connector can take a few minutes to sync. Check Connectors in a few minutes to see its tools.'](assets/connect/aws-quick-connected.png)

---

## Repository Structure

- `index.html` — Pure static 9-page illustrated comic (**Cover** + **Pages 1–7**, including **Chat Mailman**, **What Does Shim Shimma Provide?**, inline **How it works**, **Shimmy (AI Studio Shim Lab)**, and **Why AWS Amplify** sections) with contextual links, full screen-reader alt text, persistent hackathon banner, and a **Deploy to Amplify** CTA.
- `deploy.html` — Step-by-step **Deploy to AWS Amplify** guide with console URLs, secrets CLI, `curl` checks, Cognito RBAC commands, and client connection screenshots.
- `README.md` — Complete Markdown edition of the comic, inline notes, deployment guide, client setup walkthrough, and alt text.
- `assets/comic/` — 9 vintage four-color newsprint comic pages (`00-cover`, `01-sandboxes`, `03-aws-squad`, `04-quick-and-polly`, `05-bedrock-buddies`, `05b-mailman`, `06-new-shims`, `06b-connector`, `07-finale`) with responsive AVIF/480w AVIF/WebP/480w WebP/JPEG variants.
- `assets/why-amplify-handshake.{avif,webp,jpg}` & `assets/shimmy-lab.{avif,webp,jpg}` — Inline mascot illustrations for **Why AWS Amplify** and **Shimmy**.
- `assets/connect/` — 8 client-connection screenshots (PNG + WebP) for Gemini, Muse, OAuth sign-in, Claude, and AWS Quick.
- `assets/references/` — Cast anchor sheet and vintage halftone style reference tile.
- `assets/prompts/` — Exact image generation prompts (`prompts.json`, `prompts.md`) and comic script (`comic_script.md`).
- `styles.css` — Zero-JS vintage newsprint styling with responsive `<picture>` media and mobile Safari calibration.
- `favicon.svg` & `favicon.ico` — Shim wedge site icons.

## License

Open source under **`MITNC-1.0`**. Built to keep chat assistants friendly, flexible, and un-stuck.
