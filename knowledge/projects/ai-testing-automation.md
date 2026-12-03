---
title: AI-Led Testing Automation
category: project
project: AI-Led Testing Automation
status: ongoing_exploration
sourceLabel: AI-Led Testing Automation (WIP)
sourceHref: /projects/ai-led-testing-automation
---

# AI-Led Testing Automation (Ongoing Client POC / Work in Progress)

## Overview & Status

- **Status:** Ongoing / Work in Progress (Active Exploration in a FinTech environment at Virtusa)
- **Important Note:** Proposed end-to-end workflows and Graph RAG / Google ADK components are under active exploration and design—not finalized completed implementations.

## Objective

Modernize software testing in a fintech environment through AI-powered test case and automation script generation grounded in enterprise requirements and business rules.

## Current Direct Ownership (Implemented / Active Work)

Devisrinivas currently owns the **retriever pipeline** for this client-facing FinTech AI testing POC, covering:
- User-input parsing and document processing.
- Embedding generation and retrieval.
- Preparing relevant context for LLM processing.
- Evaluating retrieval approaches for real-time processing at scale.

## Proposed Workflow & Architecture (Under Exploration)

Collaborating with technical architects to explore a multi-agent system with the following proposed workflow:
1. Understand user story requirements and acceptance criteria from Jira.
2. Retrieve relevant fintech business context from Confluence.
3. Generate structured BDD feature files.
4. Generate automation scripts and step definitions.
5. Validate generated test cases against requirements.
6. Support test execution and structured pass/fail analysis.

- **Candidate Technologies Under Exploration:** Multiple specialized AI agents, Graph RAG and a centralized knowledge base, knowledge-grounded generation, and workflow orchestration using Google ADK.
