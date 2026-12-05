'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FolderGit2,
  ShieldAlert,
  X,
  Eye,
} from 'lucide-react';
import {
  CORPORATE_CASE_STUDIES,
  CORPORATE_CONTACT_INFO,
  INSTITUTIONAL_CREDENTIALS,
  CaseStudy,
} from '@/lib/enterprise-data';

interface CaseStudiesAndLeadershipProps {
  brandName: string;
  onRequestSimilarEngagement: (caseTitle: string) => void;
}

export default function CaseStudiesAndLeadership({
  brandName,
  onRequestSimilarEngagement,
}: CaseStudiesAndLeadershipProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [showDossierModal, setShowDossierModal] = useState(false);

  return (
    <section
      id="case-studies"
      className="py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header: Claim-to-Proof Adjacency */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-2">
              Proven Operational Impact · Verified Engagements
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1D31] tracking-tight text-balance">
              Field-Tested Security Operations & Custom Engineering Track Record
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every service we offer is backed by documented operational
              execution—ranging from enterprise network and web application
              penetration testing to custom DevSecOps container scanning portals
              and live honeypot threat intelligence.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowDossierModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-[#0F1D31] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#0284C7]" />
            <span>View Corporate Capability Sheet & Architect Dossier</span>
          </button>
        </div>

        {/* 3-Column Verified Case Studies */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CORPORATE_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors p-7"
            >
              <div>
                {/* Unboxed Metadata Line */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 pb-4 mb-5 border-b border-slate-200">
                  <span className="font-mono font-semibold text-[#0F1D31] tabular-nums">
                    {study.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0284C7] font-medium truncate">
                    {study.domain}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F1D31] tracking-tight text-balance">
                  {study.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  {study.clientContext}
                </p>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {study.executiveSummary}
                </p>

                {/* Quantified Proof Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-2.5 pt-5 border-t border-slate-200">
                  {study.quantifiedMetrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-200/80"
                    >
                      <p className="text-sm font-bold font-mono text-[#0F1D31] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-600 leading-snug">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Unboxed Toolchain Metadata */}
                <p className="mt-5 text-xs text-slate-500">
                  <strong className="text-slate-700">Executed With: </strong>
                  {study.technologiesUsed.join(' · ')}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCase(study)}
                  className="text-xs font-semibold text-[#0F1D31] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Methodology
                </button>
                <button
                  type="button"
                  onClick={() => onRequestSimilarEngagement(study.title)}
                  className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0F1D31] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Similar Scope
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Principal Architect Leadership & Institutional Credentials Block */}
        <div
          id="leadership"
          className="mt-16 rounded-xl bg-[#0F1D31] text-white border border-slate-800 p-8 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Principal Architect Narrative */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono text-[#06BCCD]">
                EXECUTIVE LEADERSHIP & TECHNICAL GOVERNANCE
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Principal-Led Security Operations & Engineering Authority
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {brandName} is directed by{' '}
                <strong className="text-white">
                  {CORPORATE_CONTACT_INFO.principalArchitect}
                </strong>{' '}
                ({CORPORATE_CONTACT_INFO.principalRole}), bringing hands-on
                offensive security execution across network and web application
                penetration testing (Wiseman CyberSec), dynamic/static malware
                research (Threat.Zone), and continuous global threat intelligence
                contribution (Google VirusTotal).
              </p>

              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-300">
                <p>
                  <span className="text-slate-400">Academic Foundation: </span>
                  <span className="text-white font-medium">
                    {CORPORATE_CONTACT_INFO.academicFoundation}
                  </span>
                </p>
                <p>
                  <span className="text-slate-400">Headquarters: </span>
                  <span className="text-white font-medium">
                    {CORPORATE_CONTACT_INFO.headquarters}
                  </span>
                </p>
                <p>
                  <span className="text-slate-400">Core Operating Pillars: </span>
                  <span className="text-[#06BCCD] font-mono">
                    {CORPORATE_CONTACT_INFO.corePillars.join(' · ')}
                  </span>
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowDossierModal(true)}
                  className="px-4 py-2.5 rounded-lg bg-[#06BCCD] text-[#0F1D31] text-xs font-bold hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Capability Brief & CV Dossier
                </button>
                <a
                  href={CORPORATE_CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn Executive Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: 6 Verified Certifications & Industry Credentials Grid */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <p className="text-xs font-semibold text-slate-200">
                  Verified Industry Certifications & Institutional Accreditations
                </p>
                <span className="text-xs font-mono text-[#06BCCD] tabular-nums">
                  6 Verified Credentials
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INSTITUTIONAL_CREDENTIALS.map((cred) => (
                  <div
                    key={cred.id}
                    className="p-4 rounded-lg bg-[#162740]/90 border border-slate-700/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1.5">
                        <span className="font-semibold text-[#06BCCD]">
                          {cred.issuingOrganization}
                        </span>
                        <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      </div>
                      <h4 className="text-sm font-bold text-white leading-snug">
                        {cred.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                        {cred.domainFocus}
                      </p>
                    </div>
                    <p className="mt-3 pt-2.5 border-t border-slate-700/60 text-[11px] font-mono text-slate-400">
                      {cred.verificationScope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Technical Methodology Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8 my-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0F1D31]">
                    {selectedCase.code}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#0284C7] font-medium">
                    {selectedCase.domain}
                  </span>
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-bold text-[#0F1D31] tracking-tight"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study details"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-900 mb-1.5">
                  Operational Context & Executive Summary
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedCase.executiveSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedCase.quantifiedMetrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200"
                  >
                    <p className="text-lg font-bold font-mono text-[#0F1D31] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs font-semibold text-slate-800 mt-0.5">
                      {m.label}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {m.context}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-[#0F1D31] mb-3">
                  Step-by-Step Technical Execution Methodology
                </p>
                <ul className="space-y-2.5">
                  {selectedCase.methodology.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 mb-1">
                  Verified Client / Operational Outcome
                </p>
                <p className="text-sm font-medium text-[#0F1D31]">
                  {selectedCase.outcomeStatement}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close Case Dossier
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedCase.title;
                  setSelectedCase(null);
                  onRequestSimilarEngagement(title);
                }}
                className="px-4 py-2 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inquire About Similar Engagement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corporate Capability Graphic & Principal Architect Dossier Modal */}
      {showDossierModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl rounded-xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 my-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono text-[#0284C7]">
                  VERIFIED CORPORATE ASSETS & PRINCIPAL ARCHITECT CREDENTIALS
                </p>
                <h3
                  id="dossier-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-bold text-[#0F1D31]"
                >
                  Executive Capability Brief & Technical Credentials Dossier
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDossierModal(false)}
                aria-label="Close capability dossier"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Uploaded Corporate Capability Poster */}
              <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-950 p-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-slate-900">
                  <Image
                    src="/assets/aistudio/IMG-20261203-WA0012_8d3aea9d.jpg"
                    alt="Soheil Shaikh Cybersecurity Solutions and Web & Software Solutions Capability Brief"
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="mt-2.5 text-center text-xs text-slate-300">
                  Official Solutions Brief · Cybersecurity & Web/Software Practice
                </p>
              </div>

              {/* Right: Principal Architect Summary & Direct PDF Dossier Link */}
              <div className="lg:col-span-6 space-y-5">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-mono text-[#0284C7]">
                    PRINCIPAL ARCHITECT PROFILE
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#0F1D31]">
                    {CORPORATE_CONTACT_INFO.principalArchitect}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Cybersecurity Analyst · Threat Intelligence · Penetration
                    Testing · Cloud & Web Engineering
                  </p>
                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    Computer Science graduate (University of Mumbai) with
                    specialized operational experience across Wiseman CyberSec
                    (Network & Web Application Penetration Testing), Threat.Zone
                    (Holistic Malware Analysis Platform), and Google VirusTotal
                    (Crowdsourced Threat Intelligence Contributor).
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <p className="text-xs font-semibold text-[#0F1D31]">
                    Proprietary Security Engineering Projects
                  </p>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <FolderGit2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>
                        <strong>Honeypot Implementation for Threat Intelligence:</strong>{' '}
                        Deployed deception infrastructure to capture live adversary
                        reconnaissance and exploit traffic.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <FolderGit2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>
                        <strong>Trivy Scanner Web UI (AquaSec):</strong> Built a
                        custom web interface for container image and IaC
                        vulnerability scanning in DevSecOps workflows.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <FolderGit2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>
                        <strong>Security Scripting & Cryptography Suite:</strong>{' '}
                        Python password entropy policy evaluator, cryptographic
                        cipher implementations, and controlled defensive lab tools.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="/assets/aistudio/Soheil_Shaikh_Cybersecurity_CV_fdc59270.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="w-4 h-4 text-[#06BCCD]" />
                    <span>Open Full Technical Credentials PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowDossierModal(false)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Done Viewing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
