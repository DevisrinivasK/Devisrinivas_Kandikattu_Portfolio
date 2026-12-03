export type ProjectStatus = 'completed' | 'exploration';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ArchitectureAgent {
  number: string;
  name: string;
  role: string;
  summary: string;
  responsibilities: string[];
}

export interface PipelineStage {
  stage: string;
  name: string;
  summary: string;
}

export interface ProductCharacteristic {
  title: string;
  detail: string;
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
  homepageHighlights: string[];
  problem: string;
  objective?: string;
  whyTraditionalInsufficient?: string;
  solution: string;
  contribution: string[];
  architectureHighlights: string[];
  architectureAgents?: ArchitectureAgent[];
  workflowComparison?: {
    traditional: { label: string; flow: string; note: string };
    agentic: { label: string; flow: string; note: string };
    insight: string;
  };
  pipelineStages?: PipelineStage[];
  productCharacteristics?: ProductCharacteristic[];
  datasetValidation?: {
    datasetItems: string[];
    validationItems: string[];
    note: string;
  };
  businessValue?: string[];
  proposedWorkflow?: string[];
  outcomes: string[];
  learningsOrFuture?: {
    heading: string;
    items: string[];
  };
  metrics: ProjectMetric[];
  technologies: string[];
  repoNote: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PhilosophyQuestion {
  number: string;
  shortLabel: string;
  question: string;
  summary: string;
  inquiries: string[];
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

export const ABOUT_COPY = {
  paragraphs: [
    'I graduated in 2025 with a B.Tech in Computer Science and Engineering from NBKR Institute of Science and Technology (9.06 CGPA), and joined Virtusa in November 2025 as an Associate Engineer in Technology.',
    'My work centers on the gap between an LLM prototype and a dependable business system. Rather than treating language models as standalone chat interfaces, I focus on how intent routing, structured retrieval, deterministic APIs, and scenario-based validation work together to keep outputs accurate and traceable.',
    'Across independent builds and enterprise proof-of-concepts, I have designed four-agent RAG orchestration over relational and document stores, built an AI-driven RFP proposal intelligence pipeline, and worked on context retrieval pipelines in a fintech testing environment. Outside of engineering, serving as Chairperson of the IEEE Student Branch at NBKRIST taught me how structured execution and mentorship turn small initiatives into sustained communities.',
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

export const ENGINEERING_PHILOSOPHY = {
  eyebrow: 'Engineering Philosophy',
  title: 'How I Think Before I Build.',
  intro:
    'I believe good engineering starts long before writing the first line of code. Whenever I approach a problem, I first try to understand the people, the purpose, the impact, and the opportunity behind it.',
  questions: [
    {
      number: '01',
      shortLabel: 'End Users',
      question: 'Who are the end users of this application?',
      summary:
        'Before choosing frameworks or models, I map out the real people who will depend on the system—their day-to-day responsibilities, friction points, and how the interface fits into their workflow.',
      inquiries: [
        'Who are the intended users and what are their responsibilities?',
        'What are their expectations and current day-to-day challenges?',
        'How will they naturally interact with the proposed solution?',
      ],
    },
    {
      number: '02',
      shortLabel: 'Purpose',
      question: 'Why do we need this application?',
      summary:
        'Technology is only useful when it solves an authentic gap. I examine how work happens today, where the current process breaks down, and what underlying business or user need justifies building something new.',
      inquiries: [
        'Why is this solution necessary right now?',
        'What does the current process look like and why is it insufficient?',
        'What core business requirement or user need are we addressing?',
      ],
    },
    {
      number: '03',
      shortLabel: 'Problem & Impact',
      question:
        'What problem does it solve, what impact does it create, and how does it benefit the client or end user?',
      summary:
        'I define success in concrete outcomes rather than model novelty—looking at whether the system measurably improves accuracy, clarity, productivity, or decision-making for the people using it.',
      inquiries: [
        'What specific problem are we solving and how does it improve the existing workflow?',
        'Does it improve productivity, efficiency, accuracy, or decision-making?',
        'What meaningful, lasting impact will it have on the client or end user?',
      ],
    },
    {
      number: '04',
      shortLabel: 'Advantage & Build',
      question:
        'How can this application help my customer stand out among competitors, and how am I going to build it?',
      summary:
        'Beyond checking off requirements, I look for where thoughtful architecture creates a real edge—and choose technologies that keep the system scalable, maintainable, and practical to evolve.',
      inquiries: [
        'How can technology create a competitive advantage in products, services, or operations?',
        'What makes the solution genuinely valuable or differentiated?',
        'What architecture and stack will keep it scalable, maintainable, and practical?',
      ],
    },
  ] as PhilosophyQuestion[],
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
    subtitle:
      'An intelligent multi-agent retrieval architecture for dynamic, multi-source knowledge retrieval.',
    affiliation: 'Independent Proof of Concept',
    status: 'completed',
    statusLabel: 'Validated PoC · 24/24 Tests Passed',
    summary:
      'An independently designed four-agent RAG proof of concept built with LangGraph to dynamically plan and orchestrate retrieval across heterogeneous banking data sources—validated across 8 scenarios and 24 test cases.',
    homepageHighlights: [
      'Designed four specialized agents: Retrieval Planner, Multi-Source Retrieval, Evidence Aggregator, and Response Agent.',
      'Dynamic query-dependent routing across policy documents and structured banking SQL records.',
      'Validated on a synthetic banking dataset (50 customers, 100 accounts, 300 transactions, 24 cases, 25 documents).',
    ],
    problem:
      'Banking customer-experience queries—such as disputed transactions, account inquiries, or policy clarifications—often require correlating structured records with unstructured policy rules. A single fixed vector-search pipeline cannot dynamically choose or combine heterogeneous sources based on what a specific question demands.',
    objective:
      'Demonstrate how Agentic RAG differs from traditional RAG by building an intelligent retrieval system that dynamically plans, selects, and orchestrates modular retrieval capabilities across multiple heterogeneous information sources.',
    whyTraditionalInsufficient:
      'Traditional RAG works well for a relatively fixed document corpus with a single retrieval path, but extending it across mixed enterprise sources (such as policy documents alongside SQL records) requires rigid custom plumbing and forces every query through the same retrieval strategy.',
    solution:
      'Built a four-agent LangGraph workflow that treats information sources as modular retrieval capabilities. Instead of running every query through an identical vector-search step, a Retrieval Planner Agent determines intent and formulates a query-dependent retrieval plan executed by specialized downstream agents.',
    architectureAgents: [
      {
        number: '01',
        name: 'Retrieval Planner Agent',
        role: 'Orchestrator & Entry Point',
        summary:
          'Makes retrieval query-dependent rather than fixed by analyzing user intent and planning which sources are needed.',
        responsibilities: [
          'Receives the user query, interprets intent, and identifies required information.',
          'Determines whether a query can be answered from a single source (e.g., policy documents alone) or requires multiple sources (e.g., policy rules plus SQL records).',
          'Formulates the retrieval plan and coordinates downstream workflow execution.',
        ],
      },
      {
        number: '02',
        name: 'Multi-Source Retrieval Agent',
        role: 'Dynamic Execution Layer',
        summary:
          'Executes the retrieval plan across heterogeneous knowledge sources treated as modular capabilities.',
        responsibilities: [
          'Receives the retrieval plan from the planner and identifies the required sources.',
          'Routes policy-related queries to policy document search and structured queries to SQL database retrieval.',
          'Invokes multiple retrieval sources when queries span both structured records and policy knowledge.',
        ],
      },
      {
        number: '03',
        name: 'Evidence Aggregator Agent',
        role: 'Grounding & Citation Store',
        summary:
          'Preserves traceability so generated responses are backed by retrieved records rather than unsupported LLM output.',
        responsibilities: [
          'Collects retrieved evidence across all invoked sources.',
          'Maintains source references and organizes citations.',
          'Associates supporting evidence directly with retrieved facts prior to answer synthesis.',
        ],
      },
      {
        number: '04',
        name: 'Response Agent',
        role: 'Grounded Synthesis',
        summary:
          'Translates verified evidence and retrieved context into a clear, citation-backed answer.',
        responsibilities: [
          'Receives retrieved information together with organized supporting evidence.',
          'Synthesizes context accurately without inventing unverified claims.',
          'Drafts a clear, user-friendly response incorporating relevant citations.',
        ],
      },
    ],
    workflowComparison: {
      traditional: {
        label: 'Traditional RAG',
        flow: 'User Query → Embedding Generation → Vector Search → Relevant Chunk Retrieval → Context Construction → LLM Response Generation',
        note: 'Effective for a single, fixed knowledge corpus, but harder to extend cleanly when queries span structured databases and unstructured documents.',
      },
      agentic: {
        label: 'Agentic RAG (This Architecture)',
        flow: 'User Query → Retrieval Planner Agent → Retrieval Plan → Multi-Source Retrieval Agent → Evidence Aggregator Agent → Response Agent',
        note: 'Introduces an explicit planning and orchestration layer that dynamically selects modular retrieval tools per query.',
      },
      insight:
        'Traditional RAG is effective for a fixed knowledge corpus, but extending it to heterogeneous enterprise sources can require additional retrieval logic and integration work. Agentic RAG addresses this by treating data sources as modular tools and allowing an agent to dynamically select and orchestrate them based on the user’s query. This makes the architecture more extensible as new enterprise systems such as CRM platforms, SQL databases, APIs, and knowledge repositories are introduced.',
    },
    contribution: [
      'Independently designed and implemented the four-agent LangGraph routing and state-management architecture.',
      'Constructed a synthetic banking dataset covering customers, accounts, transactions, cases, and policy documents.',
      'Implemented evidence aggregation and citation tracking so answers remain grounded in retrieved facts.',
      'Authored and executed a POC validation suite covering 8 banking scenarios and 24 test cases.',
    ],
    architectureHighlights: [
      'Four specialized agents with clear separation of planning, retrieval, evidence, and synthesis',
      'Query-dependent single-source vs. multi-source retrieval planning in LangGraph',
      'Modular treatment of SQL database records and policy document search',
      'Evidence aggregation and citation grounding before final response generation',
    ],
    datasetValidation: {
      datasetItems: [
        '50 synthetic customers',
        '100 accounts',
        '300 transactions',
        '24 support cases',
        '25 banking policy documents',
      ],
      validationItems: [
        '8 end-to-end banking scenarios implemented',
        '24 scenario-based test cases passed',
      ],
      note: 'All figures reflect controlled proof-of-concept validation on a synthetic dataset, not production deployment benchmarks.',
    },
    outcomes: [
      'Validated all 8 banking scenarios with 24/24 test cases passing on the synthetic dataset.',
      'Demonstrated how modular multi-source planning handles both policy-only questions and cross-source queries (such as disputed transactions) without forcing a single fixed retrieval path.',
    ],
    learningsOrFuture: {
      heading: 'Technical Learnings & Architectural Insights',
      items: [
        'Separating planning from retrieval execution keeps routing logic inspectable and prevents retrieval tools from becoming tightly coupled to prompts.',
        'Dedicated evidence aggregation makes hallucination auditing straightforward because citations are structured before the Response Agent drafts prose.',
        'Treating data sources as modular tools prepares the architecture to onboard additional enterprise systems cleanly as requirements grow.',
      ],
    },
    metrics: [
      { label: 'Architecture', value: '4 Agents' },
      { label: 'Customers / Accounts', value: '50 / 100' },
      { label: 'Txns / Cases / Docs', value: '300 / 24 / 25' },
      { label: 'POC Validation', value: '8 Scenarios · 24/24' },
    ],
    technologies: ['Python', 'LangGraph', 'LangChain', 'Gemini', 'RAG', 'SQL', 'Vector Retrieval'],
    repoNote: 'Independent POC — walkthrough and architecture details available on request or via GitHub.',
    repoUrl: 'https://github.com/DevisrinivasK',
  },
  {
    slug: 'proposal-intelligence',
    index: '02',
    title: 'Proposal Intelligence Platform',
    subtitle:
      'An AI-powered platform that transforms RFP documents into structured proposal intelligence.',
    affiliation: 'Virtusa Internal PoC',
    status: 'completed',
    statusLabel: 'Presented to Senior Stakeholders',
    summary:
      'Sole-developed enterprise document intelligence POC designed to turn unstructured RFP documents into a structured eight-stage proposal workflow—spanning parsing, extraction, 10-category classification, clarification generation, knowledge reuse, solutioning, configurable estimation, and resource planning.',
    homepageHighlights: [
      'Designed an 8-stage RFP workflow: Parse → Extract → Classify → Clarify → Recommend → Solution → Estimate → Resource Plan.',
      'Built FastAPI REST services, Groq-powered 10-category classification, embedding-based RAG Q&A, UI, and Harness plugin exploration.',
      'Human-reviewable and editable at every stage, presented to an SVP and a Principal Solution Architect.',
    ],
    problem:
      'Enterprise proposal cycles require teams to dissect lengthy RFP documents, extract requirements, spot ambiguities needing client clarification, locate reusable organizational knowledge, architect solutions, estimate effort, and plan staffing—requiring heavy manual coordination across teams.',
    objective:
      'Move beyond simple document summarization by transforming an unstructured RFP document into a structured, human-reviewable proposal foundation across an eight-stage AI-powered pipeline.',
    solution:
      'As the sole developer on this Virtusa POC, I built a FastAPI-backed document intelligence pipeline powered by Groq LLMs and vector embeddings, connecting requirement extraction and 10-category classification with clarification discovery, RAG-driven knowledge retrieval, and early architecture, estimation, and resource planning workflows.',
    pipelineStages: [
      {
        stage: '01',
        name: 'RFP Parsing',
        summary:
          'Accepts incoming RFP documents and parses unstructured text into clean, processable sections for downstream AI stages.',
      },
      {
        stage: '02',
        name: 'Requirement Extraction',
        summary:
          'Extracts core requirements, expectations, constraints, and key proposal obligations from parsed RFP sections.',
      },
      {
        stage: '03',
        name: 'Requirement Classification',
        summary:
          'Organizes extracted requirements into 10 meaningful domain categories so technical and delivery teams can review scope systematically.',
      },
      {
        stage: '04',
        name: 'Clarification Question Generation',
        summary:
          'Flags unclear, incomplete, or ambiguous RFP statements and generates targeted clarification questions before teams commit to assumptions.',
      },
      {
        stage: '05',
        name: 'Reusable Asset Recommendation',
        summary:
          'Connects requirements to an organizational knowledge layer using embeddings and RAG to surface reusable assets and prior knowledge.',
      },
      {
        stage: '06',
        name: 'Solution Architecture',
        summary:
          'Drafts an initial technical solution direction grounded in extracted requirements and retrieved organizational knowledge.',
      },
      {
        stage: '07',
        name: 'Effort Estimation',
        summary:
          'Supports effort estimation through a configurable estimation engine rather than locking teams into a single hardcoded formula.',
      },
      {
        stage: '08',
        name: 'Resource Planning',
        summary:
          'Translates estimated effort and solution scope into structured resource allocation inputs for delivery planning.',
      },
    ],
    productCharacteristics: [
      {
        title: 'Human-reviewable and editable workflow',
        detail:
          'Every pipeline stage is designed for human inspection and editing—AI accelerates preparation without removing engineering judgment.',
      },
      {
        title: 'Knowledge-driven recommendations',
        detail:
          'The embedding-backed knowledge layer surfaces relevant organizational assets to reduce duplicated proposal effort.',
      },
      {
        title: 'Configurable estimation engine',
        detail:
          'Effort estimation is designed as a configurable layer adaptable to different delivery models rather than a single rigid calculation.',
      },
      {
        title: 'End-to-end proposal foundation',
        detail:
          'Connects requirement understanding, clarification discovery, knowledge reuse, solutioning, estimation, and staffing into one coherent pipeline.',
      },
    ],
    contribution: [
      'Acted as the sole developer from document ingestion design through end-to-end POC workflow testing.',
      'Implemented RFP extraction and a 10-category requirement classification pipeline powered by Groq LLMs.',
      'Built vector embedding generation, RAG Q&A, and reusable knowledge lookup over proposal content.',
      'Developed FastAPI REST services, contributed to the user-facing review interface, and explored Harness plugin integration.',
      'Explored document gap/clarification discovery and risk/effort estimation, and presented the POC to senior Virtusa stakeholders including an SVP and a Principal Solution Architect.',
    ],
    architectureHighlights: [
      'Eight-stage structured RFP-to-proposal pipeline (Parse through Resource Plan)',
      'Groq-powered LLM extraction, 10-category classification, and clarification generation',
      'Vector embedding knowledge layer for reusable asset recommendations and RAG Q&A',
      'FastAPI REST service layer with human-editable UI and Harness plugin exploration',
    ],
    businessValue: [
      'Replaces fragmented manual RFP reading with a repeatable, structured workflow.',
      'Surfaces ambiguous requirements and clarification questions earlier in the pre-sales cycle.',
      'Encourages reuse of organizational assets and creates a structured handoff into solutioning and planning.',
    ],
    outcomes: [
      'Delivered a working end-to-end document intelligence POC as the sole developer.',
      'Successfully demonstrated the platform—including 10-category classification, RAG Q&A, and gap/risk exploration—to an SVP and Principal Solution Architect.',
    ],
    learningsOrFuture: {
      heading: 'Future Possibilities',
      items: [
        'Deepening organizational knowledge repositories so past architecture blueprints and delivery templates feed directly into recommendations.',
        'Expanding configurable estimation profiles across varied project types while keeping every stage human-editable.',
        'Integrating proposal intelligence workflows seamlessly with enterprise delivery and CI/CD ecosystems such as Harness.',
      ],
    },
    metrics: [
      { label: 'Pipeline Scope', value: '8 Stages' },
      { label: 'Classification', value: '10 Categories' },
      { label: 'Service Layer', value: 'FastAPI + Groq' },
      { label: 'Ownership', value: 'Sole Developer' },
    ],
    technologies: ['Python', 'FastAPI', 'Groq LLMs', 'Embeddings', 'RAG', 'REST APIs', 'Harness'],
    repoNote: 'Internal Virtusa POC — source code is proprietary; architecture and workflow documented here.',
  },
  {
    slug: 'ai-led-testing-automation',
    index: '03',
    title: 'AI-Led Testing Automation',
    subtitle:
      'Agentic requirement-to-test workflow exploration in a fintech engineering environment.',
    affiliation: 'Virtusa Client PoC · Ongoing',
    status: 'exploration',
    statusLabel: 'Active Exploration · Work in Progress',
    summary:
      'Ongoing fintech proof of concept investigating how specialized AI agents and grounded retrieval can translate Jira requirements and Confluence context into validated BDD feature files and automation scripts.',
    homepageHighlights: [
      'Active Ownership: Building and evaluating the retriever pipeline for real-time fintech context assembly.',
      'Under Exploration: Multi-agent orchestration with Google ADK and Graph RAG over Jira and Confluence.',
    ],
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
    repoNote: 'Ongoing client POC — workflows above clearly separate active implementation from proposed architecture.',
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
    'Designed and built Python-based LLM applications spanning document extraction, RAG pipelines, and LangGraph multi-agent workflows—including sole development of the Proposal Intelligence Platform POC.',
    'Currently own the retriever pipeline for an ongoing client-facing FinTech AI testing automation POC, handling input parsing, embedding generation, retrieval evaluation, and LLM context preparation.',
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
    { value: '~130 → 167', label: 'Student members' },
    { value: '10% → 70%', label: 'Membership renewal' },
    { value: '15+', label: 'Technical events (85%+ participation)' },
  ],
  highlights: [
    'Contributed to growing student membership from approximately 130 to 167 members across the academic year.',
    'Improved membership renewal from approximately 10% to 70% by introducing structured onboarding and consistent member outreach.',
    'Organized 15+ technical workshops, hackathons, and guest lectures with 85%+ average student participation.',
  ],
} as const;
