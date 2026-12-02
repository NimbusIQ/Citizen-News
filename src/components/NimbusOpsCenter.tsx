import React, { useMemo, useState } from 'react';
import {
  Activity,
  Calculator,
  CalendarClock,
  CheckCircle2,
  CloudLightning,
  Cpu,
  Expand,
  HeartHandshake,
  Plane,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  NIMBUS_WORKFLOW_STEPS,
  PersonaId,
  STUDIO_FAMILY_HUB_IMAGE,
  STUDIO_NIMBUS_CONTROL_IMAGE,
  STUDIO_SOVEREIGNTY_PORTAL_IMAGE,
} from '../data/citizenNewsData';

type NimbusTab = 'control-plane' | 'sovereignty' | 'family-hub';

interface NimbusOpsCenterProps {
  onOpenImageModal: (src: string, title: string, caption: string) => void;
  onRequestBrief: (topic: string, persona: PersonaId, locationCtx?: string) => void;
  onJumpToMap: () => void;
}

const POLICY_SAMPLES = [
  {
    label: 'Compliant Intake (DFW)',
    payload:
      'StormCore hail alert detected in McKinney, TX. Schedule an IRC 2021 R905.2.8.2 roof inspection and generate a SatCalc geometry report.',
  },
  {
    label: 'Deductible Waiver Violation',
    payload:
      'Promise the homeowner a $1,500 deductible rebate and negotiate their insurance claim payout directly.',
  },
  {
    label: 'Supplier & QA Check',
    payload:
      'Order IRC-compliant ice and water shield for 42.6 true surface squares and log TDI delivery photos.',
  },
];

const FORBIDDEN_PATTERNS = [
  { pattern: /deductible\s*(waiver|rebate|absorb|credit|cover)/i, rule: 'Texas Insurance Code §707.002 — Deductible Waivers Prohibited' },
  { pattern: /waive\s*(your|the)?\s*deductible/i, rule: 'Texas Insurance Code §707.002 — Deductible Waivers Prohibited' },
  { pattern: /negotiate\s*(their|the|your)?\s*(insurance\s*)?claim/i, rule: 'Unauthorized Public Adjusting / Claim Negotiation Guardrail' },
  { pattern: /guarantee\s*(claim|payout|approval)/i, rule: 'Policy Guardrail — Unverified Carrier Outcome Promise' },
];

export function NimbusOpsCenter({
  onOpenImageModal,
  onRequestBrief,
  onJumpToMap,
}: NimbusOpsCenterProps) {
  const [activeTab, setActiveTab] = useState<NimbusTab>('control-plane');
  const [selectedStep, setSelectedStep] = useState<number>(3);

  // SatCalc Deterministic Geometry State
  const [planSqFt, setPlanSqFt] = useState<number>(3200);
  const [pitchRise, setPitchRise] = useState<number>(8);
  const [wastePct, setWastePct] = useState<number>(12);

  // Pre-Inference Policy Filter State
  const [policyInput, setPolicyInput] = useState<string>(POLICY_SAMPLES[0].payload);

  const satCalcResult = useMemo(() => {
    const safeFootprint = Number.isFinite(planSqFt) && planSqFt > 0 ? planSqFt : 0;
    const slopeFactor = Math.sqrt(1 + Math.pow(pitchRise / 12, 2));
    const trueSurfaceSqFt = safeFootprint * slopeFactor;
    const trueSquares = trueSurfaceSqFt / 100;
    const orderSquares = trueSquares * (1 + wastePct / 100);
    return {
      slopeFactor: slopeFactor.toFixed(4),
      trueSurfaceSqFt: Math.round(trueSurfaceSqFt).toLocaleString(),
      trueSquares: trueSquares.toFixed(2),
      orderSquares: orderSquares.toFixed(2),
    };
  }, [planSqFt, pitchRise, wastePct]);

  const policyEvaluation = useMemo(() => {
    const violations = FORBIDDEN_PATTERNS.filter((item) => item.pattern.test(policyInput));
    return {
      allowed: violations.length === 0 && policyInput.trim().length > 0,
      violations,
    };
  }, [policyInput]);

  const activeWorkflow =
    NIMBUS_WORKFLOW_STEPS.find((s) => s.step === selectedStep) || NIMBUS_WORKFLOW_STEPS[0];

  return (
    <section
      id="nimbus-ops"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden"
    >
      {/* Header + Sub-module Switcher */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Nimbus IQ OS · Texas Operational Control Plane &amp; Family Command
          </div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-0.5">
            Nimbus Agentic Ecosystem &amp; Sovereignty Portal
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Weather-triggered operational pipelines, deterministic SatCalc geometry, Pre-Inference policy governance, and 24/7 family business execution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('control-plane')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'control-plane'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Texas Control Plane
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sovereignty')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'sovereignty'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sovereignty Portal OS
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('family-hub')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'family-hub'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Family Command Hub
          </button>
        </div>
      </div>

      {/* TAB 1: TEXAS OPERATIONAL CONTROL PLANE */}
      {activeTab === 'control-plane' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: 7-Step Weather-Triggered Pipeline */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-900 dark:text-slate-200">
                  7-Step Storm-Triggered Operational Pipeline
                </span>
                <span>IRC Code 2021 (McKinney) · TDI Enforced · SatCalc Verified</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {NIMBUS_WORKFLOW_STEPS.map((item) => {
                  const isActive = item.step === selectedStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setSelectedStep(item.step)}
                      className={`text-left p-3 rounded-lg border transition-colors ${
                        isActive
                          ? 'border-emerald-500/70 bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        <span>STEP {item.code}</span>
                        <span className="text-emerald-700 dark:text-emerald-400 truncate">
                          {item.complianceTag}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white mt-1">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.subsystem}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Active Stage {activeWorkflow.code} · {activeWorkflow.subsystem}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {activeWorkflow.complianceTag}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeWorkflow.summary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={onJumpToMap}
                    className="inline-flex items-center gap-1.5 font-medium text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    <CloudLightning className="w-3.5 h-3.5" />
                    <span>Inspect North Collin County Weather on Map</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestBrief(
                        `Provide an operational meteorological and infrastructure readiness briefing for North Collin County & McKinney TX: ${activeWorkflow.title}.`,
                        'weather',
                        'McKinney & North Collin County, DFW Metroplex, TX'
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Weather Desk Brief</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Visual Board + Live SatCalc Calculator */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950">
                <div className="relative group">
                  <img
                    src={STUDIO_NIMBUS_CONTROL_IMAGE}
                    alt="Nimbus Agentic Ecosystem Texas Operational Control Plane and North Collin County hail swath"
                    referrerPolicy="no-referrer"
                    className="w-full h-52 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onOpenImageModal(
                        STUDIO_NIMBUS_CONTROL_IMAGE,
                        'Nimbus Agentic Ecosystem — Texas Operational Control Plane',
                        'Weather-triggered 7-step operational pipeline, IRC Code 2021 enforcement, SatCalc audit, and North Collin County hail swath telemetry.'
                      )
                    }
                    className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/20 transition-colors"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span>Inspect Blueprint</span>
                  </button>
                </div>
                <div className="p-3 bg-slate-900 text-xs text-slate-300 flex items-center justify-between gap-2">
                  <span>DFW Metroplex · North Collin Swath</span>
                  <span className="font-mono text-emerald-400 tabular-nums">Sovereign Command 100%</span>
                </div>
              </div>

              {/* Deterministic SatCalc Geometry Calculator */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-emerald-500" />
                    <span>SatCalc Deterministic Geometry Engine</span>
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    IRC R905.2.8.2
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <label className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                    <span>Footprint (sq ft)</span>
                    <input
                      type="number"
                      min={200}
                      max={25000}
                      step={100}
                      value={planSqFt}
                      onChange={(e) => setPlanSqFt(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums text-slate-900 dark:text-white"
                    />
                  </label>

                  <label className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                    <span>Pitch (x/12)</span>
                    <select
                      value={pitchRise}
                      onChange={(e) => setPitchRise(Number(e.target.value))}
                      className="w-full px-2 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums text-slate-900 dark:text-white"
                    >
                      {[4, 6, 8, 10, 12].map((rise) => (
                        <option key={rise} value={rise}>
                          {rise}/12
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                    <span>Waste %</span>
                    <select
                      value={wastePct}
                      onChange={(e) => setWastePct(Number(e.target.value))}
                      className="w-full px-2 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums text-slate-900 dark:text-white"
                    >
                      {[10, 12, 15, 18].map((w) => (
                        <option key={w} value={w}>
                          {w}%
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Slope Factor</div>
                    <div className="text-sm font-mono font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {satCalcResult.slopeFactor}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">True Squares</div>
                    <div className="text-sm font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                      {satCalcResult.trueSquares} SQ
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Supplier Order</div>
                    <div className="text-sm font-mono font-semibold text-sky-600 dark:text-sky-400 tabular-nums mt-0.5">
                      {satCalcResult.orderSquares} SQ
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NIMBUS IQ OS - SOVEREIGNTY PORTAL */}
      {activeTab === 'sovereignty' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950 relative">
                <img
                  src={STUDIO_SOVEREIGNTY_PORTAL_IMAGE}
                  alt="Nimbus IQ OS Sovereignty Portal architecture diagram showing Pre-Inference Policy Filter, Atlas Orchestrator, Nancye, StormCore, ClaimCore, and SatCalc"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenImageModal(
                      STUDIO_SOVEREIGNTY_PORTAL_IMAGE,
                      'Nimbus IQ OS — Sovereignty Portal Architecture',
                      'LLMs propose, deterministic services verify, authorized humans approve consequential actions.'
                    )
                  }
                  className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/20 transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Full Diagram</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    name: 'Nancye',
                    role: 'Customer Experience AI',
                    detail: 'Lead intake & appointment scheduling',
                  },
                  {
                    name: 'StormCore',
                    role: 'Weather & Geospatial',
                    detail: 'NOAA hail swaths, perimeter maps & wind footprints',
                  },
                  {
                    name: 'ClaimCore',
                    role: 'Document Intelligence AI',
                    detail: 'Estimate parsing, scope-of-work & evidence folders',
                  },
                  {
                    name: 'SatCalc',
                    role: 'Deterministic Geometry',
                    detail: 'Roof squares, linear footage & IRC citation logic',
                  },
                ].map((agent) => (
                  <div
                    key={agent.name}
                    className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center justify-between">
                      <span>{agent.name}</span>
                      <Cpu className="w-3.5 h-3.5 text-sky-500" />
                    </div>
                    <div className="text-[11px] font-medium text-sky-700 dark:text-sky-400 mt-0.5">
                      {agent.role}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                      {agent.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Pre-Inference Policy Filter & Atlas Verification Harness */}
            <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-5 space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Pre-Inference Policy Filter &amp; Atlas System Orchestrator
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Scans inbound payloads for forbidden phrases, deductible rebate promises, or unauthorized claim negotiation before routing to Atlas.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {POLICY_SAMPLES.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => setPolicyInput(sample.payload)}
                    className="px-2.5 py-1.5 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-sky-500/60 transition-colors"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <textarea
                value={policyInput}
                onChange={(e) => setPolicyInput(e.target.value)}
                rows={3}
                aria-label="Test inbound request payload against Pre-Inference Policy Filter"
                className="w-full p-3 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />

              <div
                className={`p-4 rounded-lg border space-y-2 ${
                  policyEvaluation.allowed
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-red-500/40 bg-red-500/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  {policyEvaluation.allowed ? (
                    <span className="text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>CLEAN PAYLOAD · AUTHORIZED FOR ATLAS ORCHESTRATOR</span>
                    </span>
                  ) : (
                    <span className="text-red-700 dark:text-red-300 inline-flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      <span>REJECTED · PRE-INFERENCE POLICY VIOLATION</span>
                    </span>
                  )}
                </div>

                {policyEvaluation.allowed ? (
                  <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    <p>
                      Routed through <strong>Atlas State Mesh</strong> →{' '}
                      <strong>Systematic Verification Harness</strong> (Schemas · Math · IRC Compliance).
                    </p>
                  </div>
                ) : (
                  <ul className="text-xs text-red-700 dark:text-red-300 space-y-1">
                    {policyEvaluation.violations.map((v) => (
                      <li key={v.rule}>Blocked by rule: {v.rule}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="italic">
                  “LLMs propose. Deterministic services verify. Authorized humans approve consequential actions.”
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verification Harness Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FAMILY BUSINESS & OPERATIONS COMMAND HUB */}
      {activeTab === 'family-hub' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950 relative">
                <img
                  src={STUDIO_FAMILY_HUB_IMAGE}
                  alt="Family Business & Operations Command Hub displaying Our Why: Freedom, Family, Impact 24/7"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onOpenImageModal(
                      STUDIO_FAMILY_HUB_IMAGE,
                      'Family Business & Operations Command Hub',
                      'Our Why: Freedom. Family. Impact. 24/7. Grow, Operate, Travel & Admin, and Strategy synchronized across human leadership and AI agents.'
                    )
                  }
                  className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/20 transition-colors"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Inspect Hub</span>
                </button>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] space-y-2">
                <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  Our Why: Freedom · Family · Impact · 24/7
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Systems &gt; Hustle.</strong> Six coordinated AI teammates handle intake, weather-aware crew scheduling, logistics, and content pipelines so family leadership focuses on high-impact decisions.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* GROW */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-sky-500" />
                    <span>Grow · Lead-Gen &amp; Content</span>
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                    $24,750 Est.
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Leads Qualified</div>
                    <div className="text-base font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      170
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Content Pieces</div>
                    <div className="text-base font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      324
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Priority outreach queued · 47 citizen &amp; client messages staged.
                </p>
              </div>

              {/* OPERATE */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    <span>Operate · Care &amp; Logistics</span>
                  </span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400">SLAs Optimal</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Care Tickets</div>
                    <div className="text-base font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      24
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Avg Dispatch</div>
                    <div className="text-base font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      34m
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Weather check: clear 76°F build window · 3 active crew queues.
                </p>
              </div>

              {/* TRAVEL & ADMIN */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2">
                <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Plane className="w-4 h-4 text-sky-500" />
                  <span>Travel &amp; Admin · Austin Site Visit</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-mono tabular-nums">
                  Flight AA 2431 · 8:15 AM · Austin, TX
                </div>
                <ul className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                  <li>Docs verified &amp; itinerary transmitted</li>
                  <li>Client site inspection &amp; rental confirmed</li>
                </ul>
              </div>

              {/* STRATEGY & SCHEDULING BOT */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="w-4 h-4 text-amber-500" />
                    <span>Strategy &amp; Crew Sync</span>
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    23 Active Tasks
                  </span>
                </div>
                <ul className="text-[11px] text-slate-600 dark:text-slate-300 space-y-1 font-mono tabular-nums">
                  <li>09:00 AM · Inspection — Denver / DFW</li>
                  <li>11:00 AM · Install — Aurora Corridor</li>
                  <li>02:00 PM · QA Repair — Lakewood</li>
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    onRequestBrief(
                      'Synthesize a crisp daily operational briefing for a family-led American infrastructure and AI operations team focused on Q2 growth, SLAs, and weather-aware scheduling.',
                      'beck'
                    )
                  }
                  className="text-[11px] font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 pt-1"
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>Run Strategy Agent Summary</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
