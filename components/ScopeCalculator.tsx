'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Check,
  Copy,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { ScopePreset } from '@/lib/enterprise-data';

interface ScopeCalculatorProps {
  scopeConfig: ScopePreset;
  activePresetLabel: string;
  onChangeScopeConfig: (updated: ScopePreset, presetLabel?: string) => void;
  onTransferToContact: (summaryText: string, pillarLabel: string) => void;
  brandName: string;
}

const PILLAR_OPTIONS: {
  id: ScopePreset['pillar'];
  label: string;
  description: string;
}[] = [
  {
    id: 'cybersecurity',
    label: 'Cybersecurity & Penetration Testing',
    description: 'Manual OWASP Top 10 VAPT, network reconnaissance & threat intelligence',
  },
  {
    id: 'software',
    label: 'Custom Web & Software Engineering',
    description: 'Full-stack secure web applications, API backends & ongoing maintenance',
  },
  {
    id: 'devsecops',
    label: 'Cloud, Container & DevSecOps',
    description: 'AquaSec Trivy container auditing, IaC security & IAM hardening',
  },
  {
    id: 'full_stack',
    label: 'Unified Security + Software Build',
    description: 'End-to-end software development paired with pre-launch offensive VAPT',
  },
];

const COMPLIANCE_FRAMEWORKS = [
  'OWASP Top 10',
  'NIST CSF',
  'MITRE ATT&CK',
  'ISO 27001 Readiness',
  'Zero Trust / IAM',
  'API Security Top 10',
];

export default function ScopeCalculator({
  scopeConfig,
  activePresetLabel,
  onChangeScopeConfig,
  onTransferToContact,
  brandName,
}: ScopeCalculatorProps) {
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleCompliance = (framework: string) => {
    const exists = scopeConfig.compliance.includes(framework);
    const updatedCompliance = exists
      ? scopeConfig.compliance.filter((f) => f !== framework)
      : [...scopeConfig.compliance, framework];
    onChangeScopeConfig({
      ...scopeConfig,
      compliance:
        updatedCompliance.length > 0 ? updatedCompliance : ['OWASP Top 10'],
    });
  };

  // Compute deterministic scope assessment metrics
  const baseWeeks =
    scopeConfig.pillar === 'full_stack'
      ? 4
      : scopeConfig.pillar === 'software'
      ? 3
      : 2;

  const assetComplexityScore =
    scopeConfig.webApps * 1.2 +
    Math.ceil(scopeConfig.apiEndpoints / 15) * 0.8 +
    Math.ceil(scopeConfig.networkHosts / 25) * 0.7 +
    Math.ceil(scopeConfig.cloudContainers / 15) * 0.6;

  const urgencyFactor =
    scopeConfig.urgency === 'critical'
      ? 0.75
      : scopeConfig.urgency === 'accelerated'
      ? 0.85
      : 1.0;

  const estimatedWeeks = Math.max(
    1,
    Math.round((baseWeeks + assetComplexityScore) * urgencyFactor)
  );

  const totalTechnicalHours = Math.round(
    (baseWeeks * 28 + assetComplexityScore * 22) *
      (1 + scopeConfig.compliance.length * 0.08)
  );

  const recommendedTier =
    totalTechnicalHours > 180
      ? 'Enterprise Dedicated Engagement'
      : totalTechnicalHours > 95
      ? 'Standard Corporate Assessment & Build'
      : 'Focused Tactical Engagement';

  const currentPillarObj =
    PILLAR_OPTIONS.find((p) => p.id === scopeConfig.pillar) ||
    PILLAR_OPTIONS[0];

  const getDeliverableManifest = (): string[] => {
    const list: string[] = [];
    if (
      scopeConfig.pillar === 'cybersecurity' ||
      scopeConfig.pillar === 'full_stack'
    ) {
      list.push(
        `Manual & Automated Penetration Testing across ${scopeConfig.webApps} Web App(s) & ${scopeConfig.apiEndpoints} API Endpoints (Burp Suite / OWASP ZAP)`
      );
      list.push(
        `Nmap Attack Surface Mapping & Service Enumeration for ${scopeConfig.networkHosts} Network Host(s)`
      );
      list.push(
        'Zero-False-Positive Triaged Vulnerability Report with PoC Evidence & Remediation Verification'
      );
    }
    if (
      scopeConfig.pillar === 'software' ||
      scopeConfig.pillar === 'full_stack'
    ) {
      list.push(
        `Custom Secure-by-Design Web Application Architecture (${scopeConfig.webApps} Application Module(s))`
      );
      list.push(
        `Hardened API Layer (${scopeConfig.apiEndpoints} Endpoints) with RBAC & Cryptographic Session Controls`
      );
    }
    if (
      scopeConfig.pillar === 'devsecops' ||
      scopeConfig.cloudContainers >= 15
    ) {
      list.push(
        `AquaSec Trivy Container & IaC Vulnerability Auditing across ${scopeConfig.cloudContainers} Workload(s)`
      );
    }
    list.push(
      `Compliance & Threat Alignment Dossier (${scopeConfig.compliance.join(', ')})`
    );
    return list;
  };

  const deliverableManifest = getDeliverableManifest();

  const buildSerializedSummary = () => {
    return [
      `Engagement Scope Summary (${brandName})`,
      `Practice Pillar: ${currentPillarObj.label}`,
      `Asset Footprint: ${scopeConfig.webApps} Web App(s) · ${scopeConfig.apiEndpoints} API Endpoints · ${scopeConfig.networkHosts} Network Hosts · ${scopeConfig.cloudContainers} Cloud Containers`,
      `Aligned Frameworks: ${scopeConfig.compliance.join(', ')}`,
      `Delivery Track: ${scopeConfig.urgency.toUpperCase()} (${estimatedWeeks} Est. Weeks · ~${totalTechnicalHours} Engineering/Security Hours)`,
      `Recommended Tier: ${recommendedTier}`,
    ].join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildSerializedSummary());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    }
  };

  return (
    <section
      id="scope-calculator"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-2">
              Interactive Engagement Configurator · Technical Scoping
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1D31] tracking-tight text-balance">
              Security & Software Scope Assessment Calculator
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Configure your infrastructure footprint, target application count,
              and compliance standards to generate an immediate technical engagement
              blueprint and attach it directly to your consultation request.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="text-xs text-slate-500">
              Active Template:{' '}
              <strong className="text-slate-800">{activePresetLabel}</strong>
            </span>
            <button
              type="button"
              onClick={() =>
                onChangeScopeConfig(
                  {
                    pillar: 'cybersecurity',
                    webApps: 2,
                    apiEndpoints: 25,
                    networkHosts: 40,
                    cloudContainers: 10,
                    compliance: ['OWASP Top 10', 'NIST CSF'],
                    urgency: 'standard',
                  },
                  'Standard Enterprise VAPT'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>

        {/* 2-Column Calculator Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Parameters */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-8">
            {/* Step 1: Practice Pillar Selection */}
            <div>
              <label className="block text-xs font-semibold text-[#0F1D31] mb-3">
                01. Select Primary Engagement Practice Pillar
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PILLAR_OPTIONS.map((option) => {
                  const isSelected = scopeConfig.pillar === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        onChangeScopeConfig(
                          { ...scopeConfig, pillar: option.id },
                          option.label
                        )
                      }
                      className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#0284C7] bg-[#0F1D31] text-white'
                          : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">
                          {option.label}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#06BCCD] shrink-0" />
                        )}
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Infrastructure & Application Footprint Sliders */}
            <div className="pt-6 border-t border-slate-200">
              <label className="block text-xs font-semibold text-[#0F1D31] mb-4">
                02. Configure Target Asset & Application Footprint
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Web Applications */}
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-700">
                      Web Applications / Portals
                    </span>
                    <span className="font-mono font-bold text-[#0F1D31] tabular-nums">
                      {scopeConfig.webApps} App(s)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={scopeConfig.webApps}
                    onChange={(e) =>
                      onChangeScopeConfig({
                        ...scopeConfig,
                        webApps: Number(e.target.value),
                      })
                    }
                    aria-label="Number of Web Applications"
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>1 App</span>
                    <span>5 Apps</span>
                    <span>10 Apps</span>
                  </div>
                </div>

                {/* API Endpoints */}
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-700">
                      REST / GraphQL API Endpoints
                    </span>
                    <span className="font-mono font-bold text-[#0F1D31] tabular-nums">
                      {scopeConfig.apiEndpoints} Endpoints
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={120}
                    step={5}
                    value={scopeConfig.apiEndpoints}
                    onChange={(e) =>
                      onChangeScopeConfig({
                        ...scopeConfig,
                        apiEndpoints: Number(e.target.value),
                      })
                    }
                    aria-label="Number of API Endpoints"
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>5</span>
                    <span>60</span>
                    <span>120</span>
                  </div>
                </div>

                {/* Network Hosts / IPs */}
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-700">
                      Network Hosts / IP Attack Surface
                    </span>
                    <span className="font-mono font-bold text-[#0F1D31] tabular-nums">
                      {scopeConfig.networkHosts} Hosts
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={200}
                    step={5}
                    value={scopeConfig.networkHosts}
                    onChange={(e) =>
                      onChangeScopeConfig({
                        ...scopeConfig,
                        networkHosts: Number(e.target.value),
                      })
                    }
                    aria-label="Number of Network Hosts"
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>5 Hosts</span>
                    <span>100 Hosts</span>
                    <span>200 Hosts</span>
                  </div>
                </div>

                {/* Cloud Containers */}
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-700">
                      Cloud Containers / Trivy Images
                    </span>
                    <span className="font-mono font-bold text-[#0F1D31] tabular-nums">
                      {scopeConfig.cloudContainers} Images
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={scopeConfig.cloudContainers}
                    onChange={(e) =>
                      onChangeScopeConfig({
                        ...scopeConfig,
                        cloudContainers: Number(e.target.value),
                      })
                    }
                    aria-label="Number of Cloud Containers"
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Compliance & Security Frameworks */}
            <div className="pt-6 border-t border-slate-200">
              <label className="block text-xs font-semibold text-[#0F1D31] mb-3">
                03. Target Security Benchmarks & Governance Frameworks
              </label>
              <div className="flex flex-wrap gap-2">
                {COMPLIANCE_FRAMEWORKS.map((fw) => {
                  const active = scopeConfig.compliance.includes(fw);
                  return (
                    <button
                      key={fw}
                      type="button"
                      onClick={() => toggleCompliance(fw)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0F1D31] text-white border-[#0F1D31]'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {fw}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Delivery Schedule & Urgency */}
            <div className="pt-6 border-t border-slate-200">
              <label className="block text-xs font-semibold text-[#0F1D31] mb-3">
                04. Delivery Window & Team Allocation Priority
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'standard' as const,
                    label: 'Standard Scheduled',
                    sub: 'Normal sprint allocation',
                  },
                  {
                    id: 'accelerated' as const,
                    label: 'Accelerated Track',
                    sub: 'Priority analyst & dev pod',
                  },
                  {
                    id: 'critical' as const,
                    label: 'Critical / Audit Deadline',
                    sub: 'Immediate mobilization',
                  },
                ].map((tier) => {
                  const active = scopeConfig.urgency === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        onChangeScopeConfig({
                          ...scopeConfig,
                          urgency: tier.id,
                        })
                      }
                      className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0284C7] bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <p className="text-xs font-bold whitespace-nowrap">
                        {tier.label}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tier.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Calculated Dossier */}
          <div className="lg:col-span-5 rounded-xl bg-[#0F1D31] text-white border border-slate-800 p-6 sm:p-8">
            <div className="flex items-center justify-between pb-5 border-b border-slate-800">
              <div>
                <p className="text-xs font-mono text-[#06BCCD]">
                  LIVE ENGAGEMENT BLUEPRINT
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight">
                  {recommendedTier}
                </h3>
              </div>
              <Calculator className="w-6 h-6 text-[#06BCCD] shrink-0" />
            </div>

            {/* Quantitative Estimate Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#162740] border border-slate-700/80">
                <p className="text-xs text-slate-300">Estimated Timeline</p>
                <p className="mt-1 text-2xl font-bold font-mono text-white tabular-nums">
                  {estimatedWeeks} {estimatedWeeks === 1 ? 'Week' : 'Weeks'}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Includes testing, verification & reporting
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#162740] border border-slate-700/80">
                <p className="text-xs text-slate-300">Technical Effort</p>
                <p className="mt-1 text-2xl font-bold font-mono text-[#06BCCD] tabular-nums">
                  ~{totalTechnicalHours} Hrs
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Principal Architect & Specialist allocation
                </p>
              </div>
            </div>

            {/* Asset Summary Table */}
            <div className="mt-6 pt-5 border-t border-slate-800 text-xs space-y-2.5">
              <div className="flex items-center justify-between text-slate-300">
                <span>Practice Division</span>
                <span className="font-semibold text-white">
                  {currentPillarObj.label}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Configured Asset Footprint</span>
                <span className="font-mono text-white tabular-nums">
                  {scopeConfig.webApps} Apps · {scopeConfig.apiEndpoints} APIs ·{' '}
                  {scopeConfig.networkHosts} Hosts
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Container / Trivy Workload</span>
                <span className="font-mono text-white tabular-nums">
                  {scopeConfig.cloudContainers} Container Images
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Verification Methodology</span>
                <span className="font-mono text-[#06BCCD]">
                  100% Manual False-Positive Triage
                </span>
              </div>
            </div>

            {/* Deliverable Manifest */}
            <div className="mt-6 pt-5 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-200 mb-3">
                Included Technical Deliverables
              </p>
              <ul className="space-y-2.5">
                {deliverableManifest.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#06BCCD] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-slate-800 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onTransferToContact(
                    buildSerializedSummary(),
                    currentPillarObj.label
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#06BCCD] text-[#0F1D31] text-xs font-bold hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Attach Scope & Request Formal Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 bg-[#162740]/60 text-slate-200 text-xs font-semibold hover:bg-[#162740] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedBrief ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#06BCCD]" />
                    <span>Technical Scope Brief Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Technical Scope Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
