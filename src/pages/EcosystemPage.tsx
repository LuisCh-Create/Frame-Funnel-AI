import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  RefreshCw,
  Sparkles,
  Database,
  Cpu,
  Workflow,
  Users,
  Globe,
  BarChart3,
  Film,
  Layers,
} from 'lucide-react';
import {
  ECOSYSTEM_PHASES,
  ECOSYSTEM_NODES,
  ECOSYSTEM_CONNECTIONS,
  ECOSYSTEM_PATHWAYS,
  ARCHITECTURE_STEPS,
  EcosystemNode,
  PathwayId,
  PhaseId,
} from '../data/ecosystemData.ts';

interface EcosystemPageProps {
  onOpenAudit: () => void;
  onOpenCalendly: () => void;
}

interface LineCoords {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  type: 'data' | 'ai' | 'feedback';
  isActive: boolean;
}

export const EcosystemPage: React.FC<EcosystemPageProps> = ({
  onOpenAudit,
  onOpenCalendly,
}) => {
  const [activePathway, setActivePathway] = useState<PathwayId>('full');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('website-landing');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [lines, setLines] = useState<LineCoords[]>([]);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedNode: EcosystemNode =
    ECOSYSTEM_NODES.find((n) => n.id === selectedNodeId) || ECOSYSTEM_NODES[0];

  const activePathwayMeta =
    ECOSYSTEM_PATHWAYS.find((p) => p.id === activePathway) || ECOSYSTEM_PATHWAYS[0];

  const isNodeHighlighted = useCallback(
    (node: EcosystemNode) => {
      if (hoveredNodeId) {
        if (node.id === hoveredNodeId) return true;
        return ECOSYSTEM_CONNECTIONS.some(
          (c) =>
            (c.from === hoveredNodeId && c.to === node.id) ||
            (c.to === hoveredNodeId && c.from === node.id)
        );
      }
      if (activePathway === 'ai-points') {
        return Boolean(node.isAiPoint);
      }
      return node.pathways.includes(activePathway);
    },
    [activePathway, hoveredNodeId]
  );

  const calculateLines = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width < 900) {
      setLines([]);
      return;
    }

    const nextLines: LineCoords[] = [];

    ECOSYSTEM_CONNECTIONS.forEach((conn) => {
      const fromEl = nodeRefs.current[conn.from];
      const toEl = nodeRefs.current[conn.to];
      if (!fromEl || !toEl) return;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      const sameColumn = Math.abs(fromRect.left - toRect.left) < 40;

      let x1: number;
      let y1: number;
      let x2: number;
      let y2: number;

      if (sameColumn) {
        x1 = fromRect.left + fromRect.width / 2 - canvasRect.left;
        y1 = fromRect.bottom - canvasRect.top;
        x2 = toRect.left + toRect.width / 2 - canvasRect.left;
        y2 = toRect.top - canvasRect.top;
      } else {
        x1 = fromRect.right - canvasRect.left;
        y1 = fromRect.top + fromRect.height / 2 - canvasRect.top;
        x2 = toRect.left - canvasRect.left;
        y2 = toRect.top + toRect.height / 2 - canvasRect.top;
      }

      let isActive = conn.pathways.includes(activePathway);
      if (hoveredNodeId) {
        isActive = conn.from === hoveredNodeId || conn.to === hoveredNodeId;
      } else if (activePathway === 'full') {
        isActive = true;
      }

      nextLines.push({
        id: conn.id,
        x1,
        y1,
        x2,
        y2,
        type: conn.type,
        isActive,
      });
    });

    setLines(nextLines);
  }, [activePathway, hoveredNodeId]);

  useLayoutEffect(() => {
    calculateLines();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      calculateLines();
    });
    observer.observe(canvas);
    window.addEventListener('resize', calculateLines);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', calculateLines);
    };
  }, [calculateLines]);

  const getNodeIcon = (nodeId: string) => {
    switch (nodeId) {
      case 'website-landing':
        return <Globe className="w-4 h-4 text-blue-400 shrink-0" />;
      case 'paid-media':
        return <BarChart3 className="w-4 h-4 text-blue-400 shrink-0" />;
      case 'crm-leads':
        return <Database className="w-4 h-4 text-blue-400 shrink-0" />;
      case 'content-assets':
        return <Film className="w-4 h-4 text-blue-400 shrink-0" />;
      case 'unified-dashboard':
        return <Layers className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'ai-opportunity-engine':
        return <Cpu className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'lead-nurture':
        return <Workflow className="w-4 h-4 text-orange-400 shrink-0" />;
      case 'ai-content-engine':
      case 'creative-performance-system':
        return <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />;
      default:
        return <Users className="w-4 h-4 text-emerald-400 shrink-0" />;
    }
  };

  const getPhaseBadgeColor = (phaseId: PhaseId) => {
    switch (phaseId) {
      case 'phase-1':
        return 'text-blue-400';
      case 'phase-2':
        return 'text-amber-400';
      case 'phase-3':
        return 'text-orange-400';
      case 'phase-4':
        return 'text-emerald-400';
    }
  };

  const stackSummary = [
    '1. Wix + GA4 + Clarity',
    '2. Google & Meta Ads',
    '3. HubSpot / GHL / Monday CRM',
    '4. Looker Studio + Power BI + AI Copilots',
    '5. Motion + Triple Whale',
    '6. Discovery Funnel & Client Reporting',
  ];

  return (
    <div className="py-12 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 space-y-8">
      {/* Page Title Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1c1c24]">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <span>Frame &amp; Funnel Operating System</span>
            <span aria-hidden="true">&middot;</span>
            <span className="text-white">Visual MarTech Ecosystem Map</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            4-Phase Data-to-Revenue Operating System.
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
            How Frame &amp; Funnel turns fragmented website clicks, paid media spend, CRM records, and video performance into automated AI execution and measurable client revenue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenAudit}
            className="px-5 py-3 border border-neutral-700 hover:border-white text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            Audit Your Stack
          </button>
          <button
            onClick={onOpenCalendly}
            className="px-6 py-3 bg-white hover:bg-neutral-200 text-black font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span>Book Strategy Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Row: Context Card + Interactive Pathway Selector (mirrors Reference Screenshot 3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Operating System Context */}
        <div className="lg:col-span-6 bg-[#0b0b10] border border-[#22222c] p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
              <span>System Context &amp; Composable MarTech Stack</span>
              <span className="text-white">Data-to-Revenue Loop</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Eliminating Silos Between Cinema Creative &amp; Paid Media
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Most agencies separate media buying, creative production, CRM lead tracking, and reporting into disconnected silos. Our 4-phase architecture connects every signal from Wix &amp; Meta/Google Ads through BI intelligence and AI automation straight to booked discovery calls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#1a1a22]">
            {stackSummary.map((item) => (
              <div
                key={item}
                className="px-3 py-2 bg-[#121218] border border-[#20202a] text-xs font-mono text-neutral-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Data-to-Decision Pathways */}
        <div className="lg:col-span-6 bg-[#0b0b10] border border-[#22222c] p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
              <span>Interactive Data-to-Revenue Pathways</span>
              <span className="text-amber-400">Click to Trace Flow</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {ECOSYSTEM_PATHWAYS.map((pathway) => {
                const isSelected = activePathway === pathway.id;
                return (
                  <button
                    key={pathway.id}
                    type="button"
                    onClick={() => {
                      setActivePathway(pathway.id);
                      if (pathway.id === 'audit-funnel') setSelectedNodeId('lead-nurture');
                      else if (pathway.id === 'creative-loop') setSelectedNodeId('creative-performance-system');
                      else if (pathway.id === 'ai-points') setSelectedNodeId('ai-opportunity-engine');
                      else setSelectedNodeId('website-landing');
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-black border-white'
                        : 'bg-[#121218] text-neutral-300 border-[#252530] hover:border-neutral-500 hover:text-white'
                    }`}
                  >
                    {pathway.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-[#121219] border border-[#282834] text-xs sm:text-sm text-neutral-200 leading-relaxed">
            <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400 block mb-1">
              Active Trace: {activePathwayMeta.label}
            </span>
            {activePathwayMeta.description}
          </div>
        </div>
      </div>

      {/* Main Visual 4-Phase Ecosystem Architecture Canvas (mirrors Reference Screenshot 1) */}
      <section className="bg-[#09090d] border border-[#22222c] overflow-hidden shadow-2xl">
        {/* Architecture Top Bar + Legend */}
        <div className="bg-[#0e0e14] border-b border-[#1f1f28] px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-white">
              Visual MarTech Ecosystem Architecture
            </span>
            <span className="hidden sm:inline text-neutral-600">|</span>
            <span className="hidden sm:inline text-xs text-neutral-400">
              Click any node to inspect inputs, tools &amp; outputs
            </span>
          </div>

          {/* Flow Legend */}
          <div className="flex flex-wrap items-center gap-5 text-[11px] font-mono text-neutral-300">
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-amber-400 inline-block" />
              <span>Data &amp; Telemetry Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-orange-500 inline-block" />
              <span>AI Decision &amp; Automation Trigger</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 border-t-2 border-dashed border-emerald-400 inline-block" />
              <span>Closed-Loop Feedback</span>
            </div>
          </div>
        </div>

        {/* 4-Phase Columns + SVG Connector Layer */}
        <div className="p-5 sm:p-7 space-y-6">
          <div ref={canvasRef} className="relative">
            {/* Desktop Dynamic Curved SVG Arrows */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-10"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrow-data"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
                </marker>
                <marker
                  id="arrow-ai"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f97316" />
                </marker>
              </defs>

              {lines.map((line) => {
                const dx = Math.abs(line.x2 - line.x1);
                const isVertical = dx < 20;
                const d = isVertical
                  ? `M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`
                  : `M ${line.x1} ${line.y1} C ${line.x1 + dx * 0.45} ${line.y1}, ${line.x2 - dx * 0.45} ${line.y2}, ${line.x2} ${line.y2}`;

                const strokeColor = line.type === 'ai' ? '#f97316' : '#f59e0b';
                const markerEnd = line.type === 'ai' ? 'url(#arrow-ai)' : 'url(#arrow-data)';

                return (
                  <path
                    key={line.id}
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={line.isActive ? 2 : 1.25}
                    strokeOpacity={line.isActive ? 0.85 : 0.14}
                    markerEnd={markerEnd}
                    className="transition-opacity duration-200"
                  />
                );
              })}
            </svg>

            {/* 4 Phase Columns Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-20 items-stretch">
              {ECOSYSTEM_PHASES.map((phase) => {
                const phaseNodes = ECOSYSTEM_NODES.filter((n) => n.phaseId === phase.id);

                return (
                  <div
                    key={phase.id}
                    className="bg-[#0d0d13] border border-[#1d1d26] p-3.5 flex flex-col gap-4"
                  >
                    {/* Phase Header Card */}
                    <div className={`p-4 border ${phase.headerBgClass}`}>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-300 block">
                        {phase.stepNumber}
                      </span>
                      <h3 className="text-base sm:text-lg font-display font-bold text-white mt-0.5 leading-snug">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-neutral-300/90 mt-1 leading-snug">
                        {phase.subtitle}
                      </p>
                    </div>

                    {/* Nodes inside Phase */}
                    <div className="flex flex-col gap-4 flex-1 justify-between">
                      {phaseNodes.map((node) => {
                        const isSelected = selectedNodeId === node.id;
                        const highlighted = isNodeHighlighted(node);

                        return (
                          <button
                            key={node.id}
                            ref={(el) => {
                              nodeRefs.current[node.id] = el;
                            }}
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            onMouseEnter={() => setHoveredNodeId(node.id)}
                            onMouseLeave={() => setHoveredNodeId(null)}
                            className={`w-full text-left p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#161621] border-white shadow-lg ring-1 ring-white/40'
                                : highlighted
                                  ? 'bg-[#111118] border-[#2c2c38] hover:border-neutral-400'
                                  : 'bg-[#0c0c11] border-[#1a1a22] opacity-35 hover:opacity-80'
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-[10px] font-mono uppercase tracking-wider ${getPhaseBadgeColor(
                                    phase.id
                                  )}`}
                                >
                                  {node.kicker}
                                </span>
                                {node.isAiPoint && (
                                  <span className="px-1.5 py-0.5 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-[10px] font-mono uppercase tracking-wider shrink-0">
                                    {node.aiTag}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-start gap-2">
                                <div className="mt-0.5">{getNodeIcon(node.id)}</div>
                                <div>
                                  <h4 className="text-sm font-display font-bold text-white leading-snug">
                                    {node.title}
                                  </h4>
                                  {node.subtitle && (
                                    <span className="text-[11px] font-mono text-neutral-400 block mt-0.5">
                                      {node.subtitle}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <p className="text-xs text-neutral-300 leading-relaxed">
                                {node.summary}
                              </p>
                            </div>

                            {/* Bottom Highlight Strip */}
                            <div className="p-2.5 bg-[#09090d] border border-[#22222c] text-[11px] leading-snug">
                              <span className="font-mono font-semibold text-amber-400">
                                {node.flowLabel} &rarr;{' '}
                              </span>
                              <span className="text-neutral-200">{node.flowValue}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Closed-Loop Performance Feedback Banner */}
          <div className="p-4 sm:p-5 bg-[#10241c] border border-emerald-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <RefreshCw className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-mono font-bold uppercase tracking-wider text-emerald-300 block">
                  Closed-Loop Performance Feedback (Phase 4 &rarr; Phase 1 &amp; Phase 2)
                </span>
                <p className="text-neutral-200 mt-0.5">
                  Every booked Discovery Call, closed Client contract, published Case Study, and attribution insight flows back into CRM revenue records, Content Assets, and the AI Opportunity Engine—compounding creative accuracy and lowering CAC over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row: Interactive Node Inspector + 4-Step Data-to-Revenue Architecture (mirrors Reference Screenshot 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Selected Node Inspector */}
        <div className="lg:col-span-7 bg-[#0b0b10] border border-[#242430] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#1e1e26]">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                <span className={getPhaseBadgeColor(selectedNode.phaseId)}>
                  {ECOSYSTEM_PHASES.find((p) => p.id === selectedNode.phaseId)?.stepNumber}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{selectedNode.kicker}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight flex items-center gap-2.5">
                {getNodeIcon(selectedNode.id)}
                <span>{selectedNode.title}</span>
              </h2>
            </div>

            {selectedNode.isAiPoint ? (
              <span className="px-3 py-1 bg-orange-500/15 border border-orange-500/40 text-orange-300 text-xs font-mono uppercase tracking-wider shrink-0 w-fit">
                {selectedNode.aiTag}
              </span>
            ) : (
              <span className="px-3 py-1 bg-[#14141c] border border-[#262632] text-neutral-300 text-xs font-mono uppercase tracking-wider shrink-0 w-fit">
                {selectedNode.subtitle || 'Operating System Node'}
              </span>
            )}
          </div>

          <p className="text-sm text-neutral-300 leading-relaxed">
            {selectedNode.summary}
          </p>

          {/* Optional Linear Workflow Strip for Workflow / Journey Nodes */}
          {selectedNode.detail.workflowSteps && (
            <div className="p-4 bg-[#111118] border border-[#232330] space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 block">
                Documented Sequence Flow
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {selectedNode.detail.workflowSteps.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="px-2.5 py-1 bg-[#191924] border border-[#2d2d3a] text-white">
                      {step}
                    </span>
                    {idx < selectedNode.detail.workflowSteps!.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* 2x2 Deep Dive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Box 1: Inputs / Data Captured */}
            <div className="p-4 bg-[#101016] border border-[#1f1f29] space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 block">
                {selectedNode.detail.inputsLabel}
              </span>
              <ul className="space-y-1.5 text-xs text-neutral-200">
                {selectedNode.detail.inputs.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-neutral-500 font-mono">&middot;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 2: Tools & Platforms / Themes */}
            <div className="p-4 bg-[#101016] border border-[#1f1f29] space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 block">
                {selectedNode.detail.toolsLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.detail.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 bg-[#181822] border border-[#2a2a36] text-xs font-mono text-neutral-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Box 3: Outputs & Actions */}
            <div className="p-4 bg-[#101016] border border-[#1f1f29] space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 block">
                {selectedNode.detail.outputsLabel}
              </span>
              <ul className="space-y-1.5 text-xs text-neutral-200">
                {selectedNode.detail.outputs.map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">&rarr;</span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 4: Strategic Role */}
            <div className="p-4 bg-[#101016] border border-[#1f1f29] space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-orange-400 block">
                {selectedNode.detail.strategicRoleLabel}
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {selectedNode.detail.strategicRole}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Complete 4-Phase Architecture Summary */}
        <div className="lg:col-span-5 bg-[#0b0b10] border border-[#242430] p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 block">
              Complete Data-to-Revenue Architecture
            </span>
            <h2 className="text-2xl font-display font-bold text-white tracking-tight">
              How Information Flows Through Frame &amp; Funnel
            </h2>
          </div>

          <div className="space-y-3">
            {ARCHITECTURE_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-4 bg-[#111117] border border-[#20202a] flex items-start gap-3.5"
              >
                <span className="w-7 h-7 bg-white text-black font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-display font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#1e1e26] flex flex-col sm:flex-row gap-3">
            <button
              onClick={onOpenCalendly}
              className="flex-1 py-3 px-4 bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Deploy This System</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenAudit}
              className="flex-1 py-3 px-4 border border-neutral-700 text-neutral-200 hover:border-white hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Free Audit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
