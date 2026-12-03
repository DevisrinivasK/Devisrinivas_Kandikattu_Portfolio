# Devisrinivas Kandikattu — AI Engineer Portfolio & RAG Assistant

Personal portfolio website with an integrated **"Ask Devi's AI Assistant"** client-side RAG conversational assistant built using React, TypeScript, Vite, Tailwind CSS, Transformers.js, and WebLLM (with zero paid model APIs).

## Tech Stack

- **Portfolio UI:** React 19, TypeScript, Vite 6, Tailwind CSS v4, React Router v7, `lucide-react`
- **RAG & Embeddings:** `@huggingface/transformers` (`Xenova/all-MiniLM-L6-v2`, 384-d embeddings + BM25 hybrid search)
- **Optional Browser LLM:** `@mlc-ai/web-llm` (`Llama-3.2-1B-Instruct-q4f16_1-MLC` via WebGPU) + optional local Ollama fallback (`http://localhost:11434`)
- **Typography & Palette:** Warm Paper (`#FAF9F6`) & Deep Forest (`#1B4D3E`), `Newsreader` + `Inter` + `JetBrains Mono`

## Local Development

```bash
npm install
npm run dev
```

## Knowledge Indexing & RAG Evaluation

Whenever files under `knowledge/` are updated, regenerate precomputed chunk embeddings and run the 24-question RAG evaluation suite:

```bash
npm run index:knowledge
npm run eval:rag
```

See [docs/RAG_ARCHITECTURE_AND_EVALUATION.md](docs/RAG_ARCHITECTURE_AND_EVALUATION.md) for architecture details, browser requirements, model download sizes, and evaluation results.

## Production Build & Deployment

```bash
npm run build
npm run preview
```

Includes SPA routing configuration for Vercel (`vercel.json`) and Netlify / Cloudflare Pages (`public/_redirects`).
