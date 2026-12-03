interface ProjectDiagramProps {
  slug: string;
}

export function ProjectDiagram({ slug }: ProjectDiagramProps) {
  if (slug === 'agentic-rag-banking') {
    return (
      <figure className="w-full rounded-sm border border-border bg-surface p-4 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 680 232"
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label="Four-agent Agentic RAG Banking System architecture diagram"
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

            {/* User Query */}
            <rect x="8" y="42" width="84" height="54" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="50" y="65" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              User Query
            </text>
            <text x="50" y="81" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Banking CX
            </text>

            <line x1="92" y1="69" x2="116" y2="69" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-forest)" />

            {/* Agent 1: Retrieval Planner */}
            <rect x="120" y="34" width="128" height="70" rx="3" fill="#1B4D3E" />
            <text x="184" y="54" textAnchor="middle" fill="#EBF2EF" fontSize="9" fontFamily="JetBrains Mono, monospace">
              AGENT 01
            </text>
            <text x="184" y="70" textAnchor="middle" fill="#FAF9F6" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Retrieval Planner
            </text>
            <text x="184" y="86" textAnchor="middle" fill="#EBF2EF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Intent &amp; Plan
            </text>

            <line x1="248" y1="69" x2="274" y2="69" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-forest)" />

            {/* Agent 2: Multi-Source Retrieval */}
            <rect x="278" y="34" width="136" height="70" rx="3" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.4" />
            <text x="346" y="54" textAnchor="middle" fill="#1B4D3E" fontSize="9" fontFamily="JetBrains Mono, monospace">
              AGENT 02
            </text>
            <text x="346" y="70" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Multi-Source Retrieval
            </text>
            <text x="346" y="86" textAnchor="middle" fill="#66625C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Dynamic Execution
            </text>

            {/* Modular Sources below Agent 2 */}
            <line x1="312" y1="104" x2="246" y2="148" stroke="#1B4D3E" strokeWidth="1.1" markerEnd="url(#arrow-forest)" />
            <line x1="346" y1="104" x2="346" y2="148" stroke="#1B4D3E" strokeWidth="1.1" markerEnd="url(#arrow-forest)" />
            <line x1="380" y1="104" x2="446" y2="148" stroke="#1B4D3E" strokeWidth="1.1" markerEnd="url(#arrow-forest)" />

            <rect x="176" y="152" width="120" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="236" y="173" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Policy Documents
            </text>
            <text x="236" y="188" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
              25 Docs (Vector)
            </text>

            <rect x="304" y="152" width="124" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="366" y="173" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Structured SQL
            </text>
            <text x="366" y="188" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
              50 Cust · 100 Acct · 300 Txn
            </text>

            <rect x="436" y="152" width="106" height="48" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="489" y="173" textAnchor="middle" fill="#161615" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="600">
              Case Records
            </text>
            <text x="489" y="188" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
              24 Support Cases
            </text>

            <line x1="414" y1="69" x2="440" y2="69" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-forest)" />

            {/* Agent 3: Evidence Aggregator */}
            <rect x="444" y="34" width="114" height="70" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="501" y="54" textAnchor="middle" fill="#1B4D3E" fontSize="9" fontFamily="JetBrains Mono, monospace">
              AGENT 03
            </text>
            <text x="501" y="70" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Evidence Aggregator
            </text>
            <text x="501" y="86" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Citations &amp; Proof
            </text>

            <line x1="558" y1="69" x2="578" y2="69" stroke="#1B4D3E" strokeWidth="1.3" markerEnd="url(#arrow-forest)" />

            {/* Agent 4: Response Agent */}
            <rect x="582" y="34" width="90" height="70" rx="3" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.4" />
            <text x="627" y="54" textAnchor="middle" fill="#1B4D3E" fontSize="9" fontFamily="JetBrains Mono, monospace">
              AGENT 04
            </text>
            <text x="627" y="70" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
              Response
            </text>
            <text x="627" y="86" textAnchor="middle" fill="#66625C" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Grounded
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-xs text-ink-muted">
          <span>Four-agent LangGraph orchestration across modular banking sources</span>
          <span className="font-mono text-[11px] text-accent">8 scenarios · 24/24 tests passed</span>
        </figcaption>
      </figure>
    );
  }

  if (slug === 'proposal-intelligence') {
    return (
      <figure className="w-full rounded-sm border border-border bg-surface p-4 sm:p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 680 218"
            className="h-auto w-full min-w-[540px]"
            role="img"
            aria-label="Proposal Intelligence Platform eight-stage RFP pipeline diagram"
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

            {/* Row 1: Stages 1 - 4 */}
            <rect x="12" y="18" width="142" height="52" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="83" y="38" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">01 · PARSE</text>
            <text x="83" y="55" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">RFP Parsing</text>

            <line x1="154" y1="44" x2="178" y2="44" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="182" y="18" width="142" height="52" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="253" y="38" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">02 · EXTRACT</text>
            <text x="253" y="55" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">Requirements</text>

            <line x1="324" y1="44" x2="348" y2="44" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="352" y="18" width="142" height="52" rx="3" fill="#1B4D3E" />
            <text x="423" y="38" textAnchor="middle" fill="#EBF2EF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">03 · CLASSIFY</text>
            <text x="423" y="55" textAnchor="middle" fill="#FAF9F6" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">10 Categories</text>

            <line x1="494" y1="44" x2="518" y2="44" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="522" y="18" width="146" height="52" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="595" y="38" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">04 · CLARIFY</text>
            <text x="595" y="55" textAnchor="middle" fill="#161615" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">Gap Questions</text>

            {/* Connector from Stage 04 down to Stage 05 */}
            <path d="M 595 70 L 595 88 L 83 88 L 83 102" fill="none" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            {/* Row 2: Stages 5 - 8 */}
            <rect x="12" y="106" width="142" height="54" rx="3" fill="#FAF9F6" stroke="#1B4D3E" strokeWidth="1.3" />
            <text x="83" y="126" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">05 · RECOMMEND</text>
            <text x="83" y="143" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">Knowledge Assets</text>

            <line x1="154" y1="133" x2="178" y2="133" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="182" y="106" width="142" height="54" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="253" y="126" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">06 · SOLUTION</text>
            <text x="253" y="143" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">Architecture</text>

            <line x1="324" y1="133" x2="348" y2="133" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="352" y="106" width="142" height="54" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="423" y="126" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">07 · ESTIMATE</text>
            <text x="423" y="143" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">Configurable Effort</text>

            <line x1="494" y1="133" x2="518" y2="133" stroke="#1B4D3E" strokeWidth="1.2" markerEnd="url(#arrow-proposal)" />

            <rect x="522" y="106" width="146" height="54" rx="3" fill="#FAF9F6" stroke="#CFC9BE" />
            <text x="595" y="126" textAnchor="middle" fill="#1B4D3E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">08 · RESOURCE PLAN</text>
            <text x="595" y="143" textAnchor="middle" fill="#161615" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">Staffing Inputs</text>

            {/* Human-in-the-loop bar */}
            <rect x="12" y="176" width="656" height="30" rx="3" fill="#EBF2EF" stroke="#1B4D3E" strokeDasharray="4 3" />
            <text x="340" y="195" textAnchor="middle" fill="#1B4D3E" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="500">
              HUMAN-REVIEWABLE &amp; EDITABLE AT EVERY STAGE · FASTAPI + GROQ LLMS + RAG KNOWLEDGE LAYER
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-xs text-ink-muted">
          <span>Eight-stage RFP-to-proposal pipeline with human review and knowledge reuse</span>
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
