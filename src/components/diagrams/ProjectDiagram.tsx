interface ProjectDiagramProps {
  slug: string;
}

export function ProjectDiagram({ slug }: ProjectDiagramProps) {
  if (slug === 'agentic-rag-banking') {
    return (
      <figure className="w-full rounded-sm border border-border bg-subtle/50 p-4 sm:p-5">
        <svg
          viewBox="0 0 640 210"
          className="h-auto w-full"
          role="img"
          aria-label="Agentic RAG Banking System routing architecture diagram"
        >
          <defs>
            <marker
              id="arrow-forest"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4D3E" />
            </marker>
          </defs>

          {/* Query */}
          <rect x="12" y="79" width="96" height="52" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="60" y="101" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            User Query
          </text>
          <text x="60" y="117" textAnchor="middle" fill="#73706A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Banking CX
          </text>

          <line x1="108" y1="105" x2="144" y2="105" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-forest)" />

          {/* LangGraph Router */}
          <rect x="148" y="70" width="124" height="70" rx="4" fill="#1B4D3E" />
          <text x="210" y="99" textAnchor="middle" fill="#FAF9F6" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
            LangGraph Router
          </text>
          <text x="210" y="116" textAnchor="middle" fill="#EBF2EF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Intent &amp; Plan
          </text>

          {/* Branch Lines */}
          <path d="M 272 90 L 308 38" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
          <line x1="272" y1="105" x2="308" y2="105" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
          <path d="M 272 120 L 308 172" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />

          {/* 3 Sources */}
          <rect x="312" y="14" width="160" height="46" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="392" y="34" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Structured SQL
          </text>
          <text x="392" y="49" textAnchor="middle" fill="#73706A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            50 Cust · 100 Acct · 300 Txn
          </text>

          <rect x="312" y="82" width="160" height="46" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="392" y="102" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Policy Vector RAG
          </text>
          <text x="392" y="117" textAnchor="middle" fill="#73706A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            25 Policy Documents
          </text>

          <rect x="312" y="150" width="160" height="46" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="392" y="170" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Cases &amp; Service APIs
          </text>
          <text x="392" y="185" textAnchor="middle" fill="#73706A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            24 Cases · CRM Context
          </text>

          {/* Merge to Grounded Output */}
          <path d="M 472 37 L 506 90" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
          <line x1="472" y1="105" x2="504" y2="105" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
          <path d="M 472 173 L 506 120" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />

          <rect x="508" y="68" width="120" height="74" rx="4" fill="#FFFFFF" stroke="#1B4D3E" strokeWidth="1.5" />
          <text x="568" y="96" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            Evidence &amp;
          </text>
          <text x="568" y="111" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            Validation
          </text>
          <text x="568" y="128" textAnchor="middle" fill="#1B4D3E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            24 / 24 Tests Pass
          </text>
        </svg>
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>FIG 01 — LANGGRAPH INTENT ROUTING &amp; MULTI-SOURCE CORRELATION</span>
          <span>8 SCENARIOS VALIDATED</span>
        </figcaption>
      </figure>
    );
  }

  if (slug === 'proposal-intelligence') {
    return (
      <figure className="w-full rounded-sm border border-border bg-subtle/50 p-4 sm:p-5">
        <svg
          viewBox="0 0 640 170"
          className="h-auto w-full"
          role="img"
          aria-label="Proposal Intelligence Platform architecture diagram"
        >
          <defs>
            <marker
              id="arrow-proposal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4D3E" />
            </marker>
          </defs>

          <rect x="12" y="57" width="110" height="56" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="67" y="82" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            Proposal Docs
          </text>
          <text x="67" y="98" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Ingest &amp; Extract
          </text>

          <line x1="122" y1="85" x2="156" y2="85" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-proposal)" />

          <rect x="160" y="20" width="150" height="52" rx="4" fill="#1B4D3E" />
          <text x="235" y="43" textAnchor="middle" fill="#FAF9F6" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            Groq LLM Classifier
          </text>
          <text x="235" y="59" textAnchor="middle" fill="#EBF2EF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            10 Categories
          </text>

          <rect x="160" y="98" width="150" height="52" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="235" y="121" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            Embeddings &amp; RAG
          </text>
          <text x="235" y="137" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Vector Q&amp;A + Gaps
          </text>

          <path d="M 310 46 L 352 74" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-proposal)" />
          <path d="M 310 124 L 352 96" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-proposal)" />

          <rect x="356" y="55" width="122" height="60" rx="4" fill="#FFFFFF" stroke="#1B4D3E" strokeWidth="1.4" />
          <text x="417" y="81" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
            FastAPI Service
          </text>
          <text x="417" y="97" textAnchor="middle" fill="#1B4D3E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            REST Endpoints
          </text>

          <line x1="478" y1="85" x2="510" y2="85" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-proposal)" />

          <rect x="514" y="34" width="114" height="44" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
          <text x="571" y="55" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Web Interface
          </text>
          <text x="571" y="69" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Review &amp; Q&amp;A
          </text>

          <rect x="514" y="92" width="114" height="44" rx="4" fill="#FFFFFF" stroke="#CFC9BE" strokeDasharray="4 3" />
          <text x="571" y="113" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Harness Plugin
          </text>
          <text x="571" y="127" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Explored Integration
          </text>
        </svg>
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>FIG 02 — DOCUMENT EXTRACTION, 10-CATEGORY CLASSIFICATION &amp; FASTAPI LAYER</span>
          <span>VIRTUSA INTERNAL POC</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="w-full rounded-sm border border-dashed border-wip-border bg-wip-bg/40 p-4 sm:p-5">
      <svg
        viewBox="0 0 640 175"
        className="h-auto w-full"
        role="img"
        aria-label="AI-Led Testing Automation proposed workflow diagram"
      >
        <defs>
          <marker
            id="arrow-wip"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8A4B08" />
          </marker>
        </defs>

        <rect x="12" y="48" width="110" height="72" rx="4" fill="#FFFFFF" stroke="#CFC9BE" />
        <text x="67" y="75" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
          Jira + Confluence
        </text>
        <text x="67" y="92" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Reqs &amp; Context
        </text>

        <line x1="122" y1="84" x2="152" y2="84" stroke="#8A4B08" strokeWidth="1.3" markerEnd="url(#arrow-wip)" />

        {/* Active ownership */}
        <rect x="156" y="42" width="142" height="84" rx="4" fill="#1B4D3E" />
        <text x="227" y="71" textAnchor="middle" fill="#FAF9F6" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
          Retriever Pipeline
        </text>
        <text x="227" y="88" textAnchor="middle" fill="#EBF2EF" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Active Ownership
        </text>
        <text x="227" y="103" textAnchor="middle" fill="#EBF2EF" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Parse · Embed · Context
        </text>

        <line x1="298" y1="84" x2="328" y2="84" stroke="#8A4B08" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrow-wip)" />

        {/* Proposed ADK + Graph RAG */}
        <rect x="332" y="42" width="144" height="84" rx="4" fill="#FFFFFF" stroke="#8A4B08" strokeDasharray="5 3" strokeWidth="1.3" />
        <text x="404" y="71" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
          Google ADK Agents
        </text>
        <text x="404" y="88" textAnchor="middle" fill="#8A4B08" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Proposed / Exploring
        </text>
        <text x="404" y="103" textAnchor="middle" fill="#73706A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Graph RAG Grounding
        </text>

        <line x1="476" y1="84" x2="506" y2="84" stroke="#8A4B08" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrow-wip)" />

        <rect x="510" y="42" width="118" height="84" rx="4" fill="#FFFFFF" stroke="#8A4B08" strokeDasharray="5 3" strokeWidth="1.3" />
        <text x="569" y="71" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
          BDD &amp; Scripts
        </text>
        <text x="569" y="88" textAnchor="middle" fill="#73706A" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Validate &amp; Run
        </text>
        <text x="569" y="103" textAnchor="middle" fill="#8A4B08" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Target Output
        </text>
      </svg>
      <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-wip-fg">
        <span>FIG 03 — SOLID: CURRENT RETRIEVER WORK · DASHED: PROPOSED EXPLORATION</span>
        <span>WIP · FINTECH POC</span>
      </figcaption>
    </figure>
  );
}
