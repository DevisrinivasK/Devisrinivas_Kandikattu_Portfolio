export type ProjectStatus = 'completed' | 'exploration';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  affiliation: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string[];
  architectureHighlights: string[];
  proposedWorkflow?: string[];
  outcomes: string[];
  metrics: ProjectMetric[];
  technologies: string[];
  repoNote: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Devisrinivas Kandikattu',
  shortName: 'Devisrinivas K.',
  firstName: 'Devisrinivas',
  role: 'Associate Engineer – Technology',
  company: 'Virtusa',
  since: 'November 2025',
  location: 'Nellore, Andhra Pradesh, India',
  headline:
    'Building intelligent systems that turn complex business problems into practical, verifiable AI solutions.',
  subheadline:
    'AI Engineer at Virtusa working across Agentic AI, RAG architectures, and Document Intelligence—focused on grounded, domain-aware systems rather than isolated LLM demos.',
  positioning:
    'AI Engineer | Agentic AI | RAG Systems | Document Intelligence | AI-Native Engineering',
  email: 'devisrinivaskandikattu03@gmail.com',
  phone: '+91 93984 64101',
  phoneHref: 'tel:+919398464101',
  githubUrl: 'https://github.com/DevisrinivasK',
  linkedinUrl: 'https://www.linkedin.com/in/devisrinivaskandikattu/',
  resumePath: `${import.meta.env.BASE_URL}Devisrinivas_AI_Engineer.pdf`,
  resumeFilename: 'Devisrinivas_Kandikattu_AI_Engineer_Resume.pdf',
} as const;

export const LEDGER_ITEMS = [
  { label: 'Current Role', value: 'Associate Engineer · Virtusa' },
  { label: 'Focus Areas', value: 'Agentic AI, RAG, Document Intelligence' },
  { label: 'Primary Stack', value: 'Python, LangGraph, FastAPI, SQL' },
  { label: 'Active Exploration', value: 'FinTech AI Testing · Google ADK & Graph RAG' },
] as const;

export const ABOUT_COPY = {
  paragraphs: [
    'I graduated in 2025 with a B.Tech in Computer Science and Engineering from NBKR Institute of Science and Technology (9.06 CGPA), and joined Virtusa in November 2025 as an Associate Engineer in Technology.',
    'My work centers on the gap between an LLM prototype and a dependable business system. Rather than treating language models as standalone chat interfaces, I focus on how intent routing, structured retrieval, deterministic APIs, and scenario-based validation work together to keep outputs accurate and traceable.',
    'Across independent builds and enterprise proof-of-concepts, I have designed LangGraph multi-source routing over relational and document stores, built FastAPI-backed document classification pipelines, and worked on context retrieval pipelines in a fintech testing environment. Outside of engineering, serving as Chairperson of the IEEE Student Branch at NBKRIST taught me how structured execution and mentorship turn small initiatives into sustained communities.',
  ],
  principles: [
    {
      title: 'Grounding before generation',
      detail:
        'Responses should trace back to verified SQL records, policy chunks, or domain documents—never unverified model memory.',
    },
    {
      title: 'Architecture over prompt tricks',
      detail:
        'Explicit state machines, typed tool routing, and deterministic backend services make AI behavior debuggable and testable.',
    },
    {
      title: 'Scenario-level validation',
      detail:
        'Every workflow is evaluated against concrete business edge cases and measurable test scenarios before considering it ready.',
    },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI & LLM Engineering',
    items: [
      'Generative AI',
      'Agentic AI',
      'Multi-Agent Systems',
      'Retrieval-Augmented Generation (RAG)',
      'Agentic RAG',
      'Graph RAG (Exploration)',
      'Document Intelligence',
      'Structured Extraction & Classification',
    ],
  },
  {
    category: 'Frameworks & Models',
    items: [
      'LangGraph',
      'LangChain',
      'Google ADK (Exploration)',
      'FastAPI',
      'Hugging Face',
      'Groq, Gemini & Ollama APIs',
    ],
  },
  {
    category: 'Programming',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    category: 'Systems & Engineering',
    items: [
      'REST APIs',
      'Vector Databases & Embeddings',
      'Hybrid SQL + Vector Retrieval',
      'Backend Development',
      'Scenario-Based Testing & Evaluation',
      'Git, GitHub & Postman',
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'agentic-rag-banking',
    index: '01',
    title: 'Agentic RAG Banking System',
    subtitle: 'Intent-routed multi-source retrieval and grounded response synthesis for banking workflows.',
    affiliation: 'Independent Proof of Concept',
    status: 'completed',
    statusLabel: 'Validated PoC · 24/24 Tests Passed',
    summary:
      'An independently built agentic RAG application using LangGraph to route customer-experience queries across structured banking records, support cases, and policy documents—validated across 8 banking scenarios and 24 test cases.',
    problem:
      'Banking support queries—such as disputed transactions, account status inquiries, or fee policy clarifications—rarely live in a single data store. A standard single-index vector RAG pipeline cannot correlate structured customer, account, and transaction histories with unstructured policy rules.',
    solution:
      'Designed an intent-aware routing architecture in LangGraph that classifies incoming banking requests, plans multi-source retrieval across SQL tables, policy-document vector search, CRM context, and service endpoints, and aggregates evidence before synthesizing a grounded response.',
    contribution: [
      'Independently designed and implemented the end-to-end LangGraph routing and state-management workflow.',
      'Constructed and modeled a synthetic banking dataset spanning 50 customers, 100 accounts, 300 transactions, 24 cases, and 25 policy documents.',
      'Implemented evidence aggregation and validation checks so generated answers remain grounded in retrieved records.',
      'Authored and executed a validation suite covering 8 distinct banking scenarios and 24 test cases.',
    ],
    architectureHighlights: [
      'Intent classification & retrieval planning node in LangGraph',
      'Hybrid routing between structured SQL queries (accounts, transactions, cases) and vector policy search',
      'Multi-source correlation for complex flows such as disputed transactions',
      'Grounded response synthesis with evidence verification',
    ],
    outcomes: [
      'Implemented and validated 8 distinct banking customer-experience workflows.',
      'All 24 scenario-based test cases passed against the synthetic dataset.',
      'Demonstrated reliable correlation across 5 entity types (customers, accounts, transactions, cases, documents).',
    ],
    metrics: [
      { label: 'Customers / Accounts', value: '50 / 100' },
      { label: 'Transactions / Cases', value: '300 / 24' },
      { label: 'Policy Documents', value: '25' },
      { label: 'Scenarios / Tests', value: '8 / 24 Passed' },
    ],
    technologies: ['Python', 'LangGraph', 'LangChain', 'Gemini', 'RAG', 'SQL', 'Vector Retrieval'],
    repoNote: 'Repository / technical walkthrough available on request or via GitHub profile.',
    repoUrl: 'https://github.com/DevisrinivasK',
  },
  {
    slug: 'proposal-intelligence',
    index: '02',
    title: 'Proposal Intelligence Platform',
    subtitle: 'Automated document extraction, 10-category LLM classification, and RAG Q&A service.',
    affiliation: 'Virtusa Internal PoC',
    status: 'completed',
    statusLabel: 'Presented to Senior Stakeholders',
    summary:
      'Sole-developed document intelligence application that extracts structured information from enterprise proposal documents, classifies content across 10 categories using Groq-powered LLMs, and exposes RAG Q&A through FastAPI REST services and a Harness plugin.',
    problem:
      'Enterprise proposal documents contain dense, inconsistently formatted technical, commercial, and compliance sections. Manual review, categorization, and gap checking across long proposals slows down pre-sales and delivery teams.',
    solution:
      'Built a backend-first document intelligence pipeline combining structured text extraction, Groq LLM-based classification across 10 predefined categories, embedding generation for semantic Q&A, and RESTful FastAPI endpoints connected to a user interface and Harness plugin exploration.',
    contribution: [
      'Acted as the sole developer from document ingestion design through end-to-end workflow testing.',
      'Implemented structured information extraction and a 10-category classification workflow powered by Groq LLMs.',
      'Built embedding generation, vector retrieval, and a RAG question-answering pipeline over proposal content.',
      'Developed FastAPI REST services, contributed to the user-facing interface, and explored Harness plugin integration.',
      'Explored document gap identification and risk estimation, and presented the working PoC to senior stakeholders including an SVP and a Principal Solution Architect.',
    ],
    architectureHighlights: [
      'Document ingestion, chunking, and structured field extraction pipeline',
      'Groq-powered LLM classification across 10 domain categories',
      'Vector embedding index for contextual Q&A over proposal sections',
      'FastAPI REST service layer + UI + Harness plugin integration exploration',
    ],
    outcomes: [
      'Delivered an end-to-end working document intelligence PoC with 10-category automated classification.',
      'Successfully demonstrated capabilities—including early gap and risk analysis—to SVP and Principal Solution Architect leadership.',
    ],
    metrics: [
      { label: 'Classification Scope', value: '10 Categories' },
      { label: 'LLM Runtime', value: 'Groq Inference' },
      { label: 'Service Layer', value: 'FastAPI REST' },
      { label: 'Ownership', value: 'Sole Developer' },
    ],
    technologies: ['Python', 'FastAPI', 'Groq LLMs', 'Embeddings', 'RAG', 'REST APIs', 'Harness'],
    repoNote: 'Internal Virtusa PoC — source code is proprietary; architecture overview shared here.',
  },
  {
    slug: 'ai-led-testing-automation',
    index: '03',
    title: 'AI-Led Testing Automation',
    subtitle: 'Agentic requirement-to-test workflow exploration in a fintech engineering environment.',
    affiliation: 'Virtusa Client PoC · Ongoing',
    status: 'exploration',
    statusLabel: 'Active Exploration · Work in Progress',
    summary:
      'Ongoing fintech proof-of-concept investigating how specialized AI agents and grounded retrieval can translate Jira requirements and Confluence context into validated BDD feature files and automation scripts.',
    problem:
      'In complex fintech delivery environments, translating evolving Jira requirements and scattered Confluence business rules into consistent BDD specifications and maintainable test automation scripts requires significant manual effort.',
    solution:
      'Exploring a multi-agent workflow orchestrated with Google ADK and backed by a centralized knowledge base. Currently, my direct engineering focus is owning and evaluating the retriever pipeline that prepares accurate domain context for downstream generation.',
    contribution: [
      'Currently own the retriever pipeline: user-input parsing, document processing, embedding generation, retrieval, and LLM context preparation.',
      'Evaluating retrieval strategies for real-time context assembly at scale in a fintech setting.',
      'Collaborating with technical architects to explore Graph RAG and centralized knowledge bases for requirement-grounded test generation.',
    ],
    architectureHighlights: [
      'Implemented / Active Focus: Retriever pipeline (input parsing, embedding generation, context preparation)',
      'Under Exploration: Specialized multi-agent orchestration using Google ADK',
      'Under Exploration: Graph-based retrieval combining Jira specs and Confluence domain knowledge',
    ],
    proposedWorkflow: [
      'Ingest user stories and acceptance criteria from Jira',
      'Retrieve relevant fintech business rules and domain context from Confluence',
      'Generate structured BDD feature files grounded in retrieved requirements',
      'Generate corresponding automation scripts and step definitions',
      'Validate generated test cases against acceptance criteria',
      'Support test execution and structured pass/fail analysis',
    ],
    outcomes: [
      'Active proof-of-concept under exploration; retriever pipeline implementation and scaling evaluation underway.',
      'Proposed end-to-end BDD/script generation and Graph RAG architecture are in active design & experimentation (not yet finalized production features).',
    ],
    metrics: [
      { label: 'Stage', value: 'Active Exploration' },
      { label: 'Current Ownership', value: 'Retriever Pipeline' },
      { label: 'Target Orchestrator', value: 'Google ADK' },
      { label: 'Domain', value: 'FinTech QA' },
    ],
    technologies: [
      'Agentic AI',
      'RAG',
      'Graph RAG (Exploring)',
      'Google ADK (Exploring)',
      'Embeddings',
      'Jira & Confluence',
      'BDD',
    ],
    repoNote: 'Ongoing client PoC — workflows above clearly separate active implementation from proposed architecture.',
  },
];

export const EXPERIENCE = {
  role: 'Associate Engineer – Technology',
  company: 'Virtusa',
  period: 'November 2025 – Present',
  location: 'India',
  summary:
    'Working in AI-native engineering and practical AI solution development, contributing to proof-of-concept systems across document intelligence, retrieval pipelines, and agentic workflows.',
  highlights: [
    'Completed Virtusa’s AI-Native Engineering Program (X.1, T4 Batch) covering Generative AI, Agentic AI, and spec-driven engineering; achieved a score of 98 in the Claude Code Capstone assessment.',
    'Designed and built Python-based LLM applications spanning document extraction, RAG pipelines, and LangGraph multi-agent workflows—including sole development of the Proposal Intelligence Platform PoC.',
    'Currently own the retriever pipeline for an ongoing client-facing FinTech AI testing automation PoC, handling input parsing, embedding generation, retrieval evaluation, and LLM context preparation.',
  ],
} as const;

export const EDUCATION = {
  degree: 'B.Tech – Computer Science and Engineering',
  institution: 'NBKR Institute of Science and Technology',
  location: 'Tirupati, Andhra Pradesh',
  period: 'July 2021 – July 2025',
  cgpa: '9.06 / 10',
} as const;

export const CERTIFICATIONS = [
  {
    name: 'Claude Certified Developer – Foundations',
    issuer: 'Anthropic',
    date: '21 November 2026',
  },
] as const;

export const LEADERSHIP = {
  role: 'Chairperson, IEEE Student Branch',
  organization: 'NBKR Institute of Science and Technology',
  period: '2024 – 2025',
  summary:
    'Led student technical initiatives, peer mentorship, and community operations for the campus IEEE Student Branch—transforming participation and member retention through structured onboarding and consistent technical programming.',
  metrics: [
    { value: '~130 → 167', label: 'Student Membership Growth' },
    { value: '10% → 70%', label: 'Membership Renewal Rate' },
    { value: '15+ Events', label: 'Workshops, Hackathons & Talks (85%+ participation)' },
  ],
  highlights: [
    'Contributed to growing student membership from approximately 130 to 167 members across the academic year.',
    'Improved membership renewal from approximately 10% to 70% by introducing structured onboarding and consistent member outreach.',
    'Organized 15+ technical workshops, hackathons, and guest lectures with 85%+ average student participation.',
  ],
} as const;
