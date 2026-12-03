---
title: Agentic RAG Banking System
category: project
project: Agentic RAG Banking System
status: completed_poc
sourceLabel: Agentic RAG Banking System
sourceHref: /projects/agentic-rag-banking
---

# Agentic RAG Banking System (Independent Proof of Concept)

## Overview & Objective

- **Subtitle:** An intelligent multi-agent retrieval architecture for dynamic, multi-source knowledge retrieval.
- **Status:** Completed and validated Proof of Concept (Independent POC, not a production deployment)
- **Technologies:** Python, LangGraph, LangChain, Gemini, RAG, SQL, Vector Retrieval

The project was developed to demonstrate how Agentic RAG works and how its architecture differs from traditional RAG when dynamically planning and orchestrating retrieval across multiple heterogeneous information sources.

## Four Specialized Agents

Rather than using a single fixed retrieval pipeline, Devisrinivas designed an architecture with four specialized agents:
- **1. Retrieval Planner Agent (Orchestrator):** Entry point that interprets intent and dynamically plans single-source vs. multi-source retrieval.
- **2. Multi-Source Retrieval Agent:** Dynamically executes the retrieval plan across policy documents and SQL database records as modular tools.
- **3. Evidence Aggregator Agent:** Collects retrieved evidence, maintains source references, and organizes citations for grounded generation.
- **4. Response Agent:** Synthesizes retrieved context and supporting evidence into a clear, citation-backed answer.

### 1. Retrieval Planner Agent (Orchestrator)

- Entry point of the Agentic RAG workflow that receives the user's query and understands user intent.
- Identifies what information is required, determines which knowledge sources need to be queried, plans the retrieval strategy, and coordinates the subsequent retrieval workflow.
- Makes retrieval query-dependent rather than fixed: single-source questions (e.g., policy-only questions) can route to policy documents alone, while cross-source questions can formulate a retrieval plan involving both policy documents and SQL database records.

### 2. Multi-Source Retrieval Agent

- Receives the retrieval plan from the Retrieval Planner Agent, identifies required sources, and dynamically retrieves information across heterogeneous knowledge sources.
- Treats information sources as modular retrieval capabilities rather than forcing every query through an identical retrieval path: policy questions retrieve from policy documents, structured queries involve SQL database retrieval, and multi-aspect questions invoke multiple sources.

### 3. Evidence Aggregator Agent

- Collects retrieved evidence across sources, maintains source references, organizes citations, and associates evidence with retrieved information.
- Ensures generated responses are supported by retrieved records rather than unsupported LLM output.

### 4. Response Agent

- Receives retrieved information together with supporting evidence, understands the context, drafts the final response, incorporates relevant citations, and produces a clear, grounded answer.

## Traditional RAG vs. Agentic RAG & Architectural Insight

- **Traditional RAG Flow:** User Query -> Embedding Generation -> Vector Search -> Relevant Chunk Retrieval -> Context Construction -> LLM Response Generation. Effective for a fixed knowledge corpus, but extending it across heterogeneous enterprise sources requires additional retrieval logic and integration work.
- **Agentic RAG Flow:** User Query -> Retrieval Planner Agent -> Retrieval Plan -> Multi-Source Retrieval Agent -> Evidence Aggregator Agent -> Response Agent.
- **Key Architectural Insight:** Traditional RAG is effective for a fixed knowledge corpus, but extending it to heterogeneous enterprise sources can require additional retrieval logic and integration work. Agentic RAG addresses this by treating data sources as modular tools and allowing an agent to dynamically select and orchestrate them based on the user's query—making the architecture more extensible as new enterprise systems such as CRM platforms, SQL databases, APIs, and knowledge repositories are introduced.

## Dataset & POC Validation

- **Synthetic Banking Dataset:** 50 customers, 100 accounts, 300 transactions, 24 cases, and 25 documents.
- **Validation:** 8 banking scenarios implemented and 24 scenario-based test cases successfully passed (these are POC validation details, not production performance benchmarks).
- **Repository Availability:** Available on request or via Devisrinivas's GitHub profile (https://github.com/DevisrinivasK).
