interface ProjectDiagramProps {
  slug: string;
}

export function ProjectDiagram({ slug }: ProjectDiagramProps) {
  if (slug === 'agentic-rag-banking') {
    return (
      <figure className="w-full rounded-sm border border-border bg-surface p-4 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 640 214"
            className="h-auto w-full min-w-[520px]"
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

            <rect x="8" y="81" width="96" height="52" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="56" y="104" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              User Query
            </text>
            <text x="56" y="120" textAnchor="middle" fill="#66625C" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Banking CX
            </text>

            <line x1="104" y1="107" x2="138" y2="107" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-forest)" />

            <rect x="142" y="72" width="126" height="70" rx="3" fill="#1B4D3E" />
            <text x="205" y="102" textAnchor="middle" fill="#FAF9F6" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              LangGraph Router
            </text>
            <text x="205" y="119" textAnchor="middle" fill="#EBF2EF" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Intent &amp; Plan
            </text>

            <path d="M 268 92 L 304 39" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
            <line x1="268" y1="107" x2="304" y2="107" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
            <path d="M 268 122 L 304 175" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />

            <rect x="308" y="14" width="166" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="391" y="35" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Structured SQL
            </text>
            <text x="391" y="51" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              50 Cust · 100 Acct · 300 Txn
            </text>

            <rect x="308" y="83" width="166" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="391" y="104" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Policy Vector RAG
            </text>
            <text x="391" y="120" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              25 Policy Documents
            </text>

            <rect x="308" y="152" width="166" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="391" y="173" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Cases &amp; Service APIs
            </text>
            <text x="391" y="189" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              24 Cases · CRM Context
            </text>

            <path d="M 474 38 L 506 92" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
            <line x1="474" y1="107" x2="504" y2="107" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />
            <path d="M 474 176 L 506 122" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-forest)" />

            <rect x="508" y="69" width="124" height="76" rx="3" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.5" />
            <text x="570" y="98" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              Evidence &amp;
            </text>
            <text x="570" y="114" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              Validation
            </text>
            <text x="570" y="132" textAnchor="middle" fill="#1B4D3E" fontSize="10" fontFamily="JetBrains Mono, monospace">
              24 / 24 Passed
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-xs text-ink-muted">
          <span>LangGraph intent routing &amp; multi-source evidence correlation</span>
          <span className="font-mono text-[11px] text-accent">8 scenarios validated</span>
        </figcaption>
      </figure>
    );
  }

  if (slug === 'proposal-intelligence') {
    return (
      <figure className="w-full rounded-sm border border-border bg-surface p-4 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 640 172"
            className="h-auto w-full min-w-[520px]"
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

            <rect x="8" y="58" width="112" height="56" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="64" y="83" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              Proposal Docs
            </text>
            <text x="64" y="99" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Ingest &amp; Extract
            </text>

            <line x1="120" y1="86" x2="154" y2="86" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-proposal)" />

            <rect x="158" y="18" width="154" height="54" rx="3" fill="#1B4D3E" />
            <text x="235" y="42" textAnchor="middle" fill="#FAF9F6" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              Groq LLM Classifier
            </text>
            <text x="235" y="59" textAnchor="middle" fill="#EBF2EF" fontSize="10" fontFamily="JetBrains Mono, monospace">
              10 Categories
            </text>

            <rect x="158" y="100" width="154" height="54" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="235" y="124" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              Embeddings &amp; RAG
            </text>
            <text x="235" y="140" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Vector Q&amp;A + Gaps
            </text>

            <path d="M 312 45 L 352 75" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-proposal)" />
            <path d="M 312 127 L 352 97" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-proposal)" />

            <rect x="356" y="56" width="124" height="60" rx="3" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.4" />
            <text x="418" y="82" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
              FastAPI Service
            </text>
            <text x="418" y="99" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              REST Endpoints
            </text>

            <line x1="480" y1="86" x2="510" y2="86" stroke="#1B4D3E" strokeWidth="1.4" markerEnd="url(#arrow-proposal)" />

            <rect x="514" y="32" width="118" height="46" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="573" y="53" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Web Interface
            </text>
            <text x="573" y="68" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Review &amp; Q&amp;A
            </text>

            <rect x="514" y="94" width="118" height="46" rx="3" fill="#FAF9F6" stroke="#CFC9BE" strokeDasharray="4 3" />
            <text x="573" y="115" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Harness Plugin
            </text>
            <text x="573" y="130" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Explored Bridge
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-xs text-ink-muted">
          <span>Document extraction, 10-category classification &amp; FastAPI service layer</span>
          <span className="font-mono text-[11px]">Virtusa PoC</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="w-full rounded-sm border border-dashed border-wip-border bg-surface p-4 sm:p-5">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 640 174"
          className="h-auto w-full min-w-[520px]"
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

          <rect x="8" y="47" width="114" height="76" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
          <text x="65" y="77" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
            Jira + Confluence
          </text>
          <text x="65" y="95" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Reqs &amp; Context
          </text>

          <line x1="122" y1="85" x2="152" y2="85" stroke="#8A4B08" strokeWidth="1.3" markerEnd="url(#arrow-wip)" />

          <rect x="156" y="42" width="144" height="86" rx="3" fill="#1B4D3E" />
          <text x="228" y="72" textAnchor="middle" fill="#FAF9F6" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
            Retriever Pipeline
          </text>
          <text x="228" y="90" textAnchor="middle" fill="#EBF2EF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Active Ownership
          </text>
          <text x="228" y="106" textAnchor="middle" fill="#EBF2EF" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Parse · Embed · Context
          </text>

          <line x1="300" y1="85" x2="328" y2="85" stroke="#8A4B08" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrow-wip)" />

          <rect x="332" y="42" width="146" height="86" rx="3" fill="#FAF9F6" stroke="#8A4B08" strokeDasharray="5 3" strokeWidth="1.3" />
          <text x="405" y="72" textAnchor="middle" fill="#161615" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">
            Google ADK Agents
          </text>
          <text x="405" y="90" textAnchor="middle" fill="#8A4B08" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Proposed / Exploring
          </text>
          <text x="405" y="106" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Graph RAG Grounding
          </text>

          <line x1="478" y1="85" x2="506" y2="85" stroke="#8A4B08" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrow-wip)" />

          <rect x="510" y="42" width="122" height="86" rx="3" fill="#FAF9F6" stroke="#8A4B08" strokeDasharray="5 3" strokeWidth="1.3" />
          <text x="571" y="72" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
            BDD &amp; Scripts
          </text>
          <text x="571" y="90" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Validate &amp; Run
          </text>
          <text x="571" y="106" textAnchor="middle" fill="#8A4B08" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Target Output
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-wip-border/60 pt-2.5 text-xs text-wip-fg">
        <span>Solid: active retriever work · Dashed: proposed Google ADK &amp; Graph RAG flow</span>
        <span className="font-mono text-[11px]">WIP · FinTech PoC</span>
      </figcaption>
    </figure>
  );
}
