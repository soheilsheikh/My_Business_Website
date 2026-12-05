'use client';

import React, { useState } from 'react';
import {
  Shield,
  Code2,
  Server,
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
  X,
  FileText,
} from 'lucide-react';
import {
  SERVICE_DIVISIONS,
  ServiceDivision,
  ScopePreset,
} from '@/lib/enterprise-data';

interface ServicesShowcaseProps {
  onSelectScopePreset: (preset: ScopePreset, serviceTitle: string) => void;
}

export default function ServicesShowcase({
  onSelectScopePreset,
}: ServicesShowcaseProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>('ALL');
  const [activeServiceModal, setActiveServiceModal] =
    useState<ServiceDivision | null>(null);

  const pillars = [
    { id: 'ALL', label: 'All Practice Divisions' },
    { id: 'Cybersecurity Solutions', label: 'Cybersecurity Solutions' },
    { id: 'Web & Software Solutions', label: 'Web & Software Solutions' },
    { id: 'Enterprise Infrastructure', label: 'Cloud, IAM & Infrastructure' },
  ];

  const filteredServices =
    selectedPillar === 'ALL'
      ? SERVICE_DIVISIONS
      : SERVICE_DIVISIONS.filter((s) => s.pillar === selectedPillar);

  return (
    <section
      id="services"
      className="py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-3">
              Enterprise Practice Architecture · Core Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1D31] tracking-tight text-balance">
              Integrated Cybersecurity Operations & Custom Software Engineering
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              We operate at the intersection of offensive security research and
              production software architecture—delivering manual penetration
              testing, threat intelligence, and custom web applications engineered
              to withstand real-world adversaries.
            </p>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter practice divisions"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-end"
          >
            {pillars.map((pillar) => {
              const isActive = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedPillar(pillar.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1D31] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredServices.map((service) => {
            const isMarquee = service.featured && selectedPillar === 'ALL';
            const colSpanClass = isMarquee
              ? 'lg:col-span-6'
              : 'lg:col-span-4';

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-colors p-7`}
              >
                <div>
                  {/* Unboxed Editorial Metadata Header */}
                  <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200/80">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#0F1D31] tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0284C7]">
                        {service.pillar}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      {service.frameworks[0]}
                    </span>
                  </div>

                  {/* Primary Title & Subtitle */}
                  <h3 className="text-xl font-bold text-[#0F1D31] tracking-tight text-balance">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {service.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  {/* Key Deliverables Preview */}
                  <div className="mt-6 pt-5 border-t border-slate-200/80">
                    <p className="text-xs font-semibold text-slate-800 mb-3">
                      Key Engagement Deliverables
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.slice(0, 3).map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Unboxed Toolchain & Standards Metadata */}
                  <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">
                      Operational Stack:{' '}
                    </span>
                    {service.toolchain.join(' · ')}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-7 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveServiceModal(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1D31] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Technical Syllabus</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectScopePreset(
                        service.defaultScopePreset,
                        service.title
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#06BCCD]" />
                    <span>Configure Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complementary Enterprise Capabilities Bar */}
        <div className="mt-12 rounded-xl bg-[#0F1D31] text-white p-7 border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono text-[#06BCCD]">
                Unified Security & Engineering Lifecycle
              </p>
              <h3 className="mt-1 text-lg font-bold tracking-tight">
                Need both custom web software development and independent security verification?
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Unlike fragmented vendors that build web applications without
                security testing—or audit systems without engineering context—our
                practice pairs full-stack software development with offensive
                penetration testing under one roof.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  onSelectScopePreset(
                    {
                      pillar: 'full_stack',
                      webApps: 2,
                      apiEndpoints: 30,
                      networkHosts: 40,
                      cloudContainers: 20,
                      compliance: ['OWASP Top 10', 'NIST CSF', 'MITRE ATT&CK'],
                      urgency: 'standard',
                    },
                    'Full-Stack Secure Web & Cybersecurity Transformation'
                  )
                }
                className="px-5 py-3 rounded-lg bg-[#06BCCD] text-[#0F1D31] text-xs font-bold hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Scope Unified Engagement
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Syllabus & Methodology Modal */}
      {activeServiceModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-service-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8 my-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0F1D31]">
                    {activeServiceModal.index}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#0284C7] font-medium">
                    {activeServiceModal.pillar}
                  </span>
                </p>
                <h3
                  id="modal-service-title"
                  className="mt-1 text-2xl font-bold text-[#0F1D31] tracking-tight"
                >
                  {activeServiceModal.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {activeServiceModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                aria-label="Close technical syllabus"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  Executive Overview & Business Outcome
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeServiceModal.summary}
                </p>
                <p className="mt-2 text-sm font-medium text-[#0F1D31] leading-relaxed">
                  {activeServiceModal.businessOutcome}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-semibold text-[#0F1D31] mb-3">
                  Complete Deliverable Specification
                </h4>
                <ul className="space-y-2.5">
                  {activeServiceModal.deliverables.map((deliv, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-lg border border-slate-200">
                  <p className="text-xs font-semibold text-slate-900 mb-1.5">
                    Platforms & Security Toolchain
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeServiceModal.toolchain.join(' · ')}
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-slate-200">
                  <p className="text-xs font-semibold text-slate-900 mb-1.5">
                    Aligned Standards & Frameworks
                  </p>
                  <p className="text-xs font-mono text-slate-600 leading-relaxed">
                    {activeServiceModal.frameworks.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close Specification
              </button>
              <button
                type="button"
                onClick={() => {
                  const preset = activeServiceModal.defaultScopePreset;
                  const title = activeServiceModal.title;
                  setActiveServiceModal(null);
                  onSelectScopePreset(preset, title);
                }}
                className="px-4 py-2 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Load into Scope Calculator
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
