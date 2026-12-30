# Shim Shimma! (`shimshimma.github.io`)

> **[AWS Amplify Your Ideas Hackathon Entry](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)** &bull; Live Site: **[shimshimma.github.io](https://shimshimma.github.io)** &bull; Core MCP Server: **[github.com/shimshimma/shimshimma](https://github.com/shimshimma/shimshimma)**

**Not an agent. Not a skill. Just a very friendly orange doorstop wedge built to help your AI chats stop hitting walls.**

Every AI chat assistant is brilliant in its own corner—and hilariously stranded in its own sandbox. **Shim Shimma** is an open-source, self-hosted **Model Context Protocol (MCP)** server that deploys straight from GitHub onto **AWS Amplify Gen 3**, giving Claude, Gemini, Muse, or any MCP client a shared toolbox outside the sandbox: cross-assistant collaboration, native AWS cloud features, fallback models across Bedrock and OpenRouter, and brand-new shims built from your own libraries, OAuth-safe APIs, and AI models.

This repo hosts the **Shim Shimma** illustrated explainer site—a 9-page vintage four-color newsprint comic with full screen-reader accessibility descriptions, inline feature notes, and a step-by-step **Deploy to AWS Amplify** guide.

---

## Why AWS Amplify Gen 3 Makes the Best MCP Host

![Vintage comic illustration of golden-orange AWS Amplify robot-buddy and bright-orange doorstop Shim shaking hands amidst sparkles and motion lines — the official peace treaty between cloud hosting and chat superpowers.](assets/why-amplify-handshake.jpg)

Spinning up a personal MCP server shouldn't require a Kubernetes degree or babysitting an expiring tunnel every time you close your laptop. AWS Amplify Gen 3 gives Shim Shimma the exact six things a real-world MCP host needs:

- **Permanent HTTPS endpoint** (`https://<your-app>.amplifyapp.com/api/mcp`) that chat connectors won't forget mid-conversation.
- **Amazon Cognito OAuth with real user groups**—proper authentication instead of tossing one bare API key everywhere.
- **Built-in Amazon S3 storage** for durable outputs like Polly MP3 voiceovers, screenshots, images, and exports.
- **Managed Postgres database** for per-shim authorization (`public.shim_permissions` & `public.oauth_principals`) and state—keeping Cognito strictly for authentication.
- **Per-key Amplify Secrets** so rotating one API key never means re-uploading an entire environment file.
- **Native IAM reach into the AWS Squad**: **Amazon Bedrock**, **Amazon Polly**, **AWS Quick**, **Strands Agents**, **AgentCore**, **Amazon SageMaker**, **Knowledge Bases**, **Amazon OpenSearch**, **AWS Lambda**, **AWS Step Functions**, **Amazon Transcribe**, and **Amazon Rekognition**.

---

## Meet Shimmy — the AI Studio Shim Lab!

![Vintage comic portrait of Shimmy, the AI Studio Shim Lab golden Labrador Retriever wearing pushed-up cyan lab goggles, a crisp white lab coat, and an orange neckerchief, grinning while holding up a tiny bright-orange stepped wedge shim.](assets/shimmy-lab.jpg)

Whenever you want to bring your own libraries or connect a new OAuth-safe API, **Shimmy** is the workshop pup for prototyping it into a real shim:

1. Pick your own library, OAuth-protected API, or AI model you want your chats to try.
2. Combine them interactively inside the AI Studio Shim Lab—API + AI + library, or just a library—nailing inputs, outputs, and permissions.
3. Ship the working shim to your Amplify server so every connected chat assistant can call it on day one.

---

## Accessible Comic Reader (Full Issue + Screen-Reader Transcripts)

Every page below carries full, accurate alt text and a concise story + technical takeaway so screen-reader users (and any human or AI reading this README) get every visual gag, every line of dialogue, and the exact AWS capability behind it.

### Cover — Meet the Shim! (`00-cover.jpg`)

![Vintage 10-cent No. 1 comic book cover titled 'SHIM SHIMMA!' with top-right lettering reading 'AWS AMPLIFY YOUR IDEAS HACKATHON ENTRY' and a red ribbon proclaiming 'NOT AN AGENT! NOT A SKILL! HERE TO HELP YOUR CHATS!' Front and center in a golden sunburst waves Shim: an absurdly earnest bright-orange ribbed doorstop wedge wearing white cartoon gloves and blue sneakers, flagged by a giant red arrow reading 'INTRODUCING THE SHIM!' A yellow bottom plaque delivers the elevator pitch: 'SHIMS ARE COOL MISSING FEATURES THAT SIT OUTSIDE YOUR CHAT SANDBOX BUILT TO HELP ADD SUPER POWERS TO YOUR CONVERSATIONS.'](assets/comic/00-cover.jpg)

**Story & takeaway:** Introduces **Shim** as a simple, humble doorstop wedge—not a sprawling autonomous agent framework, not a brittle prompt hack, just the missing external capability layer that sits outside your chat sandbox and unlocks superpowers via MCP.

### Page 1 — Chat Assistants Can't Do Everything! (`01-sandboxes.jpg`)

![Vintage two-panel comic page titled 'CHAT ASSISTANTS CAN'T DO EVERYTHING!' Labeled coral Claude, cobalt Gemini, and purple Muse sit together inside a brick sandbox gazing wistfully up at five daydream clouds: above Claude, 'I WISH I COULD MAKE IMAGES!' and 'I WISH I HAD A KNOWLEDGE BASE!'; above Gemini, 'I WISH I COULD RUN YOUR FAVORITE PYTHON LIBRARY!' and 'I WISH I COULD SPEAK IN BULGARIAN!'; above Muse, 'I WISH I COULD UPLOAD TO YOUTUBE!' Lower panel: cheerful orange wedge Shim steps through an open sunlit doorway waving warmly: 'I AM HERE TO HELP!' as all three perk up grinning.](assets/comic/01-sandboxes.jpg)

**Story & takeaway:** Broadens the problem beyond collaboration alone—every chat assistant hits real-world capability gaps (images, knowledge bases, custom libraries, spoken languages, YouTube uploads), and **Shim** shows up to bridge them.

### Page 3 — Bring in the AWS Squad! (`03-aws-squad.jpg`)

![Vintage comic page titled 'BRING IN THE AWS SQUAD!' with yellow subtitle 'OPEN ONE DOOR TO COOL CLOUD FEATURES FROM AWS!' Inside a keyhole inset, Shim pulls open twin wooden archway doors labeled 'AWS CLOUD' and 'COOL FEATURES' ('HEY! HAVE YOU SEEN ALL THE COOL FEATURES YOU CAN ADD FROM AWS?!'). Below, courtyard doors swing wide onto a three-tier arena introducing the whole AWS Squad: upper balcony with Strands Agents (DNA double-helix), Agent Core (silvery-blue glowing-core robot), SageMaker (lavender-purple brain-headed giant), and Knowledge Base (smiling open book with glowing teal circuit-brain); middle colonnade with five waving buddies—OpenSearch, Lambda, Step Functions, Transcribe, and Rekognition; foreground with AWS Quick, Claude, Gemini, Muse, and golden-orange AWS Amplify announcing: 'HI, I AM AWS AMPLIFY! I HOST YOUR SHIM SERVER SO ANY CHAT CAN CALL THE WHOLE AWS SQUAD!'](assets/comic/03-aws-squad.jpg)

**Story & takeaway:** Introduces the full **AWS Squad** in one shot—showing how **AWS Amplify** acts as the single, low-friction MCP host giving any chat assistant authenticated access to `Strands Agents`, `Agent Core`, `SageMaker`, `Knowledge Base`, `OpenSearch`, `Lambda`, `Step Functions`, `Transcribe`, `Rekognition`, and `AWS Quick` with no per-feature server sprawl.

### Page 4 — AWS Quick & Polly (`04-quick-and-polly.jpg`)

![Flowchart-shaped vintage comic page titled 'AWS QUICK & POLLY!' connected by dashed arrows. Magenta hexagon AWS Quick points to branching visual flows ('I AM AWS QUICK! I HELP YOU SEE THINGS IN FLOWS — TURN MESSY TASKS INTO VISUAL STEPS!'); Shim flourishes a hand ('Ta-da!') beside a retro microphone to introduce emerald-teal parrot Polly with audio-waveform chest feathers ('AND MEET POLLY!'); Polly spreads its wings at the mic ('SQUAWK! I AM POLLY! TEXT TO SPEECH! I CAN HELP YOU TALK — HAND ME ANY SCRIPT!'); below, Claude hands over a page labeled 'SCRIPT', Polly belts out 'TRAA-LAA!!' in musical notes, and Muse leaps cheering: 'NOW MY MOVIES HAVE A REAL VOICE!'](assets/comic/04-quick-and-polly.jpg)

**Story & takeaway:** Demonstrates real multimodal AWS shims in action: **AWS Quick** turns messy tasks into crisp visual flows, while **Amazon Polly** converts written scripts into spoken audio stored and returned cleanly for downstream video creation.

### Page 5 — Bring in More Models! (`05-bedrock-buddies.jpg`)

![Vintage stage-show comic page titled 'BRING IN MORE MODELS!' Beneath red velvet curtains and confetti, blue circuit-brain Bedrock in a plaid blazer and red bowtie introduces ten adorable pet-friend models with ribbon nameplates: OpenAI Astra, Claude Fable, Amazon Ergo, Grok, Kimi, GLM, Stability, DeepSeek, Gwen, and Mistral ('HI, I'M BEDROCK! NEED MORE FRIENDS? MEET MY CUTE MODEL BUDDIES!'). Bottom-left diamond panel: Gemini gasps in delight beside Shim ('WOAH, I CAN EVEN DO WORK WHEN MY USAGE RUNS OUT!'). Bottom-right diamond panel: retro switchboard mascot OpenRouter waves from a doorway ('I'M ALSO AVAILABLE TOO!') beside two green-accented NVIDIA Models puppies.](assets/comic/05-bedrock-buddies.jpg)

**Story & takeaway:** Multi-model resilience through **Amazon Bedrock** and optional **OpenRouter** routing—when one chat hits a usage cap or needs a second opinion, your shim server seamlessly delegates to another model family.

### Chat Mailman — Help Your Chats Talk to Each Other! (`05b-mailman.jpg`)

![Vintage three-panel comic page titled 'HELP YOUR CHATS TALK TO EACH OTHER!' Upper-left panel: orange wedge Shim in a vintage blue mailman cap and leather mailbag trots between mailboxes labeled 'CLAUDE', 'GEMINI', and 'MUSE' ('I'M YOUR CHAT MAILMAN! I CARRY MESSAGES & FILES BETWEEN DIFFERENT CLIENTS!'). Upper-right panel: mailman Shim tips his cap while passing 'SCRIPT' and 'SONG' envelopes between Claude, Gemini ('GOT CLAUDE'S SCRIPT!'), and Muse ('AND GEMINI'S SONG!'). Bottom panel: Shim waves while Claude, Gemini, and Muse toss envelopes under confetti above a yellow plaque: 'ONE SHIM MAILMAN CONNECTS ALL YOUR CHAT CLIENTS SO THEY CAN TEAM UP!'](assets/comic/05b-mailman.jpg)

**Story & takeaway:** After introducing the AWS Squad and extra models, **Shim** acts like a friendly mailman—relaying messages, scripts, and generated files cleanly between separate chat clients (`Claude`, `Gemini`, `Muse`, or any MCP client) so they can actually collaborate.

### Page 6 — New Shims to the Rescue! (`06-new-shims.jpg`)

![Vintage workshop comic page titled 'NEW SHIMS TO THE RESCUE!' with subtitle 'WIRE AI MODELS TO PYTHON & JAVASCRIPT LIBRARIES TO BUILD NEW TOOLS FAST!' On a tilted drafting board, Shim shakes hands with a wooden mannequin labeled 'DRAWING MODEL' beside smiling books 'PYTHON LIBRARIES' and 'JAVASCRIPT LIBRARIES' ('I CAN EVEN MAKE NEW FRIENDSHIPS!'). Middle-left: Shim plugs cables between a retro robot labeled 'AI MODELS' and a stacked rig labeled 'PYTHON & JS LIBRARIES' under 'PAIR ANY AI MODEL WITH PYTHON OR JAVASCRIPT LIBRARIES...'. Middle-right lightning panel: 'CLANK! ZAP!' as a sparkling golden wedge labeled 'NEW SHIM' pops out. Bottom confetti parade: Shim waves beside smiling Claude, Gemini, and Muse holding hands, captioned '...AND CREATE BRAND-NEW SHIMS WHENEVER COOL NEW LIBRARIES DROP!'](assets/comic/06-new-shims.jpg)

**Story & takeaway:** Extensibility is the whole point—pair any AI model with newly released Python or JavaScript libraries to ship fresh MCP tools quickly instead of waiting on native chat-app releases.

### What Does Shim Shimma Provide? — The Connector (`06b-connector.jpg`)

![Vintage three-panel comic page titled 'WHAT DOES SHIM SHIMMA PROVIDE?' with red subtitle ribbon: 'IT'S A CONNECTOR — MAKES ALL THE SHIM WORK HAPPEN!' Upper-left panel: orange wedge Shim routes glowing arrows at a switchboard between Claude, Gemini, Muse, tiny colorful shims, and an 'S3 FILES' cabinet ('IT'S A CONNECTOR! IT RUNS YOUR TASKS, COORDINATES FLOWS & HANDLES FILE STORAGE!'). Upper-right panel: AWS Amplify points at a 'RUN HISTORY' board lined with green checkmarks while goggled golden Lab Shimmy wags ('SEE ALL YOUR RUNS & HISTORY IN ONE PLACE!'). Bottom panel: Shim flips 'ON'/'OFF' switches on a 'SHIMS' console beside 'UPLOAD', 'DOWNLOAD', and a golden 'PERMISSIONS' shield while colorful shims cheer: 'ENABLE, DISABLE, UPLOAD, DOWNLOAD & SET SHIM PERMISSIONS—MADE EASY!'](assets/comic/06b-connector.jpg)

**Story & takeaway:** Shows what the **Shim Shimma** connector actually does day-to-day—executing tasks, coordinating flows, storing files in S3, keeping unified run history in one place, and letting you enable, disable, upload, download, and manage per-shim permissions from `/studio`.

### Page 7 — Ready to Try? Deploy on Amplify! (`07-finale.jpg`)

![Borderless confetti-filled vintage comic finale spread starring giant foreground hero Shim waving beneath a jagged speech burst reading: 'READY TO TRY? DEPLOY YOUR OWN SHIM SHIMMA ON AMPLIFY!' Behind Shim, the entire cast returns label-free: Claude, Gemini, Muse, AWS Amplify, AWS Quick, Polly, and Bedrock in a red bowtie, accompanied by the five AWS service buddies (OpenSearch and Lambda at bottom-left beside Amplify; Step Functions, Transcribe, and Rekognition at bottom-right beside Bedrock), and the four matching titans towering across the sunlit stone archway in back (Strands Agents, Agent Core, SageMaker, and Knowledge Base). Bottom ribbon banner: 'SHIM SHIMMA, HERE TO HELP YOU SHIM IT UP!'](assets/comic/07-finale.jpg)

**Story & takeaway:** Calls back the entire cast from Page 3 onward in matching designs—showing how one self-hosted **AWS Amplify** server unites chat assistants, the full AWS Squad (`Strands Agents`, `Agent Core`, `SageMaker`, `Knowledge Base`, `Bedrock`, `Polly`, `Quick`, `OpenSearch`, `Lambda`, `Step Functions`, `Transcribe`, `Rekognition`), and custom shims under a single roof.

---

## Deploy Your Own in 3 Steps

Full guide: **[deploy.html](deploy.html)** &bull; One-click console launch: **[Deploy on AWS Amplify →](https://console.aws.amazon.com/amplify/home#/deploy?repo=https://github.com/shimshimma/shimshimma)**

1. **Launch from GitHub in AWS Amplify** to deploy the Amplify Gen 3 stack into your own AWS account.
2. **Add optional secrets one by one** inside Amplify's Secrets panel (OpenRouter, Bedrock, Polly, etc.)—no full-file re-uploads.
3. **Connect your chat client** using your live `https://<your-app>.amplifyapp.com/api/mcp` endpoint and Cognito OAuth.

---

## Repository Structure

- `index.html` — 9-page illustrated comic (**Meet the Shim!** + Pages 1–7, including **What Does Shim Shimma Provide?**) with full screen-reader accessibility descriptions, persistent hackathon banner, inline float-wrapped notes (**AMPLIFY MAKES THE BEST MCP SERVERS** and **Meet Shimmy the AI Studio Shim Lab!**), and a **Deploy to Amplify** CTA.
- `deploy.html` — Separate step-by-step **Deploy to AWS Amplify** guide.
- `assets/comic/00-cover.jpg` .. `07-finale.jpg` — Final 8-page vintage four-color newsprint comic set (`832×1248`).
- `assets/why-amplify-handshake.jpg` & `assets/shimmy-lab.jpg` — Mascot illustrations used inside the inline expandable sections.
- `assets/references/` — Cast anchor sheet and vintage halftone style reference tile.
- `assets/prompts/` — Exact image generation prompts (`prompts.json`, `prompts.md`) and comic script (`comic_script.md`).
- `styles.css` — Zero-JS static newsprint styling with float-wrapped feature notes and responsive AVIF/WebP/JPEG `<picture>` assets (zero build step).

## License

Open source under **`MITNC-1.0`**. Built to keep chat assistants friendly, flexible, and un-stuck.
