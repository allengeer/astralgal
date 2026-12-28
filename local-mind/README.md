# earthymartian with a model on your own computer

`node server.mjs`, then open http://localhost:4664. Needs Node 18 or newer and Ollama 0.31.2 or newer (older ones can ignore the strict answer form), or LM Studio with its server on.

- **Workshop** (`/`, `site/index.html`): the world maker and the local agent.
- **Game** (`/game/`): a copy of the live page, with the local model in place of Claude. Its saves are in the browser, apart from the live page's.
- `llm.mjs` finds and asks the model. `lands.mjs` writes lands; the game's own `planet.js` checks and draws them. `agent.mjs` is the agent: library, memory, clock, and nothing else.
- `data/` holds the made lands, the agent's character and what it was asked to remember. Delete it to start again.
- The program listens on this computer only, refuses other websites, and only talks to model programs on this computer.

The published page on claude.ai cannot reach a model on your computer: its frame blocks every other address. That is why this is a copy.

After the live page changes: `node build.mjs <earthymartian/dist> <game/agents/agents.js> <earthymartian/data>`. It stops if a change no longer fits. Then `node test.mjs [picture folder]`, which uses a stand-in model (PLAYWRIGHT= path to Playwright for the pages).

Other settings: `PORT`, `MODEL_URL` with `MODEL_KIND` (`ollama` or `openai`), `LOCAL_MIND_DATA`.

Not in the local game: web search, and talking by microphone. 

Daughter's voice is Everly, made inside the page. Fetch her once, about 77 MB: `node ../voice/get.mjs .` (needs the internet that one time). Without her files, Daughter speaks with one of the computer's own voices. The agents always do.

## What Daughter's model is told

The game writes her questions for a very large model: every rule, every recipe and every animal, about 75,000 characters. `brief.mjs` shortens them to about 9,000 to 13,000 before they reach the local model. It keeps the rules and animals that the request and the place call for; recipes she looks up, and names the rest, so that she can ask for a missing rule once. A new rule of the game that no topic in `brief.mjs` owns is always kept.

A small model spends most of its time reading, so each question has three messages: what every request shares, what this request adds, and what is new in this round. The model reads the first two once. Ollama's llama.cpp engine can go back only to where a message began, and by default keeps up to 8 GB of old questions. Start Ollama with these to keep the places close together and the memory small:

    LLAMA_ARG_CACHE_RAM=2048 LLAMA_ARG_CHECKPOINT_MIN_SPACING_NT=512 LLAMA_ARG_CTX_CHECKPOINTS=8 ollama serve
