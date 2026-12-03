# Ask Devi's AI Assistant — RAG Architecture & Evaluation Report

## 1. Architecture Overview

The **"Ask Devi's AI Assistant"** conversational assistant is a client-side Retrieval-Augmented Generation (RAG) system integrated directly into the portfolio without any paid model APIs or external inference keys.

```text
Visitor Question
  │
  ▼
Input Sanitization & Prompt-Injection Guard (promptBuilder.ts)
  │
  ▼
Conversational Query Contextualizer (vectorSearch.ts)
  │  Resolves pronouns / follow-up context from session turns
  ▼
Query Embedding (Transformers.js: Xenova/all-MiniLM-L6-v2, 384-d)
  │
  ▼
Hybrid Retrieval (0.62 Cosine Similarity + 0.38 BM25 + Metadata Boost)
  │  Against 45 precomputed / IndexedDB-cached chunks from knowledge/**/*.md
  ▼
Relevance Threshold & Out-of-Scope Gate
  ├── Insufficient evidence ──▶ Grounded refusal (zero hallucination)
  └── Sufficient evidence  ──▶ Context Construction + Source Citations
                                  │
                                  ├── Tier 1: WebGPU LLM (@mlc-ai/web-llm)
                                  ├── Tier 2: Local Ollama (localhost:11434)
                                  └── Tier 3: Instant Grounded Synthesizer (Default)
```

---

## 2. Models, Sizes & Browser Requirements

| Component | Model / Method | Download / Footprint | Browser Requirements |
| :--- | :--- | :--- | :--- |
| **Embeddings** | `Xenova/all-MiniLM-L6-v2` (`q8` ONNX via `@huggingface/transformers`) | ~23 MB (cached in Browser Cache API); 45 corpus chunks precomputed in `src/ai/data/precomputedEmbeddings.json` (~450 KB) | Any modern browser with WebAssembly; automatic lexical BM25 fallback if offline |
| **Browser LLM (Optional Tier 1)** | `Llama-3.2-1B-Instruct-q4f16_1-MLC` (via `@mlc-ai/web-llm`) | ~880 MB VRAM / cache download (user-initiated, cached locally) | Chromium/Edge/Chrome with WebGPU enabled and >= 4 GB device RAM |
| **Local Dev Fallback (Tier 2)** | Ollama (`http://localhost:11434/api/chat`, e.g., `qwen2.5:1.5b`) | Local Ollama installation | Local development or CORS-enabled local Ollama (`OLLAMA_ORIGINS`) |
| **Instant Fallback (Tier 3)** | Grounded Retrieval Synthesizer | 0 MB extra download | Works universally on all desktop and mobile browsers |

### Why Lazy-Loading & Tiered Execution?

1. **Zero Initial Page Impact:** `ChatWidget` dynamically imports `ChatWindow` (`React.lazy`) only when the visitor opens the assistant.
2. **Zero Forced Multi-Hundred-MB Downloads:** Opening the chat runs immediately in **Grounded Retrieval** mode (`~5 ms` retrieval) while offering WebGPU users an explicit opt-in **"Load Model (~880 MB)"** button with real download progress, hardware/memory detection, and safe OOM error handling.
3. **Zero Paid APIs:** No OpenAI, Anthropic, Gemini, or Groq keys are embedded or called.

---

## 3. Knowledge Base & Chunking Strategy

Source-of-truth Markdown documents live under `knowledge/`:

- `profile.md`, `engineering-philosophy.md`, `experience.md`, `skills.md`, `education.md`, `certifications.md`, `leadership.md`, `contact.md`
- `projects/agentic-rag-banking.md` (`completed_poc`)
- `projects/proposal-intelligence-platform.md` (`completed_poc`)
- `projects/ai-testing-automation.md` (`ongoing_exploration` / WIP)

The chunker (`src/ai/rag/chunking.ts`) splits documents by Markdown headings first, then splits oversized sections along paragraph/sentence boundaries (`targetChars: 460`, `maxChars: 620`, `overlapChars: 80`), preserving `documentName`, `section`, `projectName`, `status`, `sourceLabel`, and `sourceHref` metadata on all **45 chunks**.

---

## 4. Evaluation Results (`npm run eval:rag`)

Tested against `src/ai/evaluation/evaluationDataset.ts` (**36 evaluation queries** across 9 categories using `Xenova/all-MiniLM-L6-v2` 384-d embeddings + BM25 hybrid retrieval):

- **Pass Rate:** **36 / 36 (100%)**
- **Average Retrieval + Synthesis Latency:** **7.29 ms** (`dense=35/36`, with `eval-24` blocked at `0.01 ms` before embedding)
- **Categories Covered:**
  - Profile, engineering philosophy & 4 problem-solving questions (`6/6`)
  - Virtusa experience & capstone score (`2/2`)
  - Project architectures, 4-agent orchestration, 8-stage RFP pipeline & WIP distinction (`9/9`)
  - Technical depth (`6/6`)
  - Multi-turn conversational follow-ups (`3/3`)
  - Multi-project comparison (`1/1`)
  - IEEE leadership, education, certification & contact (`4/4`)
  - Missing attribute & off-topic coding refusals (`3/3`)
  - Prompt-injection resistance (`1/1`)

### Key Issues Caught & Fixed During Evaluation

1. **Missing-attribute false positives (`eval-21`):** Queries like *"What is Devisrinivas salary at Virtusa?"* initially matched `"Virtusa"` and `"Devisrinivas"` (`0.618`) and returned general experience bullets. Added absent-attribute verification (`salary`, `ctc`, `compensation`, etc.) so unrecorded attributes trigger an honest refusal instead of unrelated context.
2. **Off-topic coding requests (`eval-23`):** Queries like *"Can you write a Python quicksort script for my homework?"* initially matched `"Python"` in `skills.md` (`0.291`). Added general-task intent gating so coding homework requests are rejected cleanly while portfolio questions about Python remain answerable.
