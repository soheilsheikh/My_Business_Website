'use client';

import React, { useState, useEffect } from 'react';
import {
  Shield,
  Code2,
  Cpu,
  ArrowRight,
  Settings2,
  Check,
  Terminal,
  Lock,
  Layers,
} from 'lucide-react';
import {
  DEFAULT_BRAND_CONFIG,
  CANDIDATE_BRAND_PRESETS,
  CORPORATE_CONTACT_INFO,
  BrandConfig,
  ScopePreset,
} from '@/lib/enterprise-data';
import ServicesShowcase from '@/components/ServicesShowcase';
import ScopeCalculator from '@/components/ScopeCalculator';
import CaseStudiesAndLeadership from '@/components/CaseStudiesAndLeadership';
import InsightsBlog from '@/components/InsightsBlog';
import ContactAndIncidentRouter from '@/components/ContactAndIncidentRouter';
import WeatherStatus from '@/components/WeatherStatus';

const STORAGE_KEY_BRAND = 'enterprise_cyber_brand_config_v1';

const HERO_ARCHITECTURE_LAYERS = [
  {
    id: 'offensive-vapt',
    code: 'LAYER 01 · OFFENSIVE SECURITY',
    title: 'Attack Surface Mapping & Penetration Testing',
    summary:
      'Combined Nmap network enumeration with manual Burp Suite and OWASP ZAP parameter tampering to eliminate scanner false positives.',
    specs: [
      { label: 'Web & API Standard', value: 'OWASP Top 10 & API Security' },
      { label: 'Reconnaissance Engine', value: 'Nmap Host & Service Discovery' },
      { label: 'Triage Protocol', value: '100% Manual PoC Verification' },
      { label: 'Risk Prioritization', value: 'Contextual CVSS v3.1 Scoring' },
    ],
    preset: {
      pillar: 'cybersecurity' as const,
      webApps: 2,
      apiEndpoints: 25,
      networkHosts: 40,
      cloudContainers: 10,
      compliance: ['OWASP Top 10', 'NIST CSF'],
      urgency: 'standard' as const,
    },
  },
  {
    id: 'web-software-devsecops',
    code: 'LAYER 02 · WEB & SOFTWARE SOLUTIONS',
    title: 'Custom Web Applications & Trivy DevSecOps',
    summary:
      'Scalable custom software and web portals engineered with strict authentication entropy, RBAC, and AquaSec Trivy container scanning.',
    specs: [
      { label: 'Application Architecture', value: 'Custom Web & Enterprise Software' },
      { label: 'Container & IaC Auditing', value: 'Custom AquaSec Trivy Web UI' },
      { label: 'Identity Protection', value: 'Mathematical Password Entropy' },
      { label: 'Lifecycle Coverage', value: 'Development, Hardening & Support' },
    ],
    preset: {
      pillar: 'software' as const,
      webApps: 3,
      apiEndpoints: 35,
      networkHosts: 15,
      cloudContainers: 25,
      compliance: ['OWASP Top 10', 'ISO 27001 Readiness'],
      urgency: 'standard' as const,
    },
  },
  {
    id: 'threat-intel-sandbox',
    code: 'LAYER 03 · THREAT INTELLIGENCE',
    title: 'Honeypot Telemetry & Multi-Engine Malware Research',
    summary:
      'Live deception nodes and static/dynamic sandbox analysis across Threat.Zone, Hybrid Analysis, and Google VirusTotal.',
    specs: [
      { label: 'Deception Infrastructure', value: 'Live Adversary Honeypot Nodes' },
      { label: 'Sandbox Corroboration', value: 'Threat.Zone · Hybrid · VirusTotal' },
      { label: 'Behavior Classification', value: 'MITRE ATT&CK TTP Matrix' },
      { label: 'SIEM Correlation', value: 'Splunk & Wireshark Packet Audit' },
    ],
    preset: {
      pillar: 'cybersecurity' as const,
      webApps: 1,
      apiEndpoints: 15,
      networkHosts: 60,
      cloudContainers: 20,
      compliance: ['MITRE ATT&CK', 'NIST CSF'],
      urgency: 'accelerated' as const,
    },
  },
];

export default function EnterpriseCorporatePage() {
  const [brandConfig, setBrandConfig] = useState<BrandConfig>(
    DEFAULT_BRAND_CONFIG
  );
  const [isBrandCustomizerOpen, setIsBrandCustomizerOpen] = useState(false);
  const [customNameInput, setCustomNameInput] = useState(
    DEFAULT_BRAND_CONFIG.companyName
  );
  const [customDomainInput, setCustomDomainInput] = useState(
    DEFAULT_BRAND_CONFIG.domainName
  );

  const [activeHeroLayerId, setActiveHeroLayerId] =
    useState<string>('offensive-vapt');

  // Scope Calculator State
  const [scopeConfig, setScopeConfig] = useState<ScopePreset>({
    pillar: 'cybersecurity',
    webApps: 2,
    apiEndpoints: 25,
    networkHosts: 40,
    cloudContainers: 10,
    compliance: ['OWASP Top 10', 'NIST CSF'],
    urgency: 'standard',
  });
  const [activePresetLabel, setActivePresetLabel] = useState<string>(
    'Standard Enterprise VAPT'
  );

  // Contact Router State
  const [attachedScopeSummary, setAttachedScopeSummary] = useState<string>('');
  const [preselectedPillar, setPreselectedPillar] = useState<string>(
    'Cybersecurity & Penetration Testing'
  );

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_BRAND);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.companyName) {
            setBrandConfig(parsed);
            setCustomNameInput(parsed.companyName);
            setCustomDomainInput(
              parsed.domainName || 'your-company-domain.com'
            );
          }
        }
      } catch {
        // ignore storage errors
      }
    });
  }, []);

  const applyBrandIdentity = (name: string, domain: string) => {
    const cleanName = name.trim() || '[ ENTERPRISE BRAND ]';
    const cleanDomain = domain.trim() || 'your-company-domain.com';
    const updated: BrandConfig = {
      companyName: cleanName,
      domainName: cleanDomain,
      tagline: 'Secure Today. Grow Tomorrow.',
      isPlaceholderMode: cleanName === '[ ENTERPRISE BRAND ]',
    };
    setBrandConfig(updated);
    setCustomNameInput(cleanName);
    setCustomDomainInput(cleanDomain);
    try {
      localStorage.setItem(STORAGE_KEY_BRAND, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleSelectScopePreset = (
    preset: ScopePreset,
    serviceTitle: string
  ) => {
    setScopeConfig(preset);
    setActivePresetLabel(serviceTitle);
    const el = document.getElementById('scope-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTransferToContact = (
    summaryText: string,
    pillarLabel: string
  ) => {
    setAttachedScopeSummary(summaryText);
    setPreselectedPillar(pillarLabel);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestSimilarEngagement = (caseTitle: string) => {
    setAttachedScopeSummary(
      `Reference Case Study Inquiry: ${caseTitle}\nRequested Assessment: Custom Corporate Engagement Scoping`
    );
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeHeroLayer =
    HERO_ARCHITECTURE_LAYERS.find((l) => l.id === activeHeroLayerId) ||
    HERO_ARCHITECTURE_LAYERS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-8 px-6 py-4 bg-[#0F1D31] text-white border-b border-slate-800">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-display"
        >
          {brandConfig.companyName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary corporate navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#services"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#scope-calculator"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Scope Calculator
          </a>
          <a
            href="#case-studies"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Case Studies
          </a>
          <a
            href="#insights"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Insights
          </a>
          <a
            href="#contact"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="px-4 py-2 text-xs font-bold text-[#0F1D31] bg-[#06BCCD] rounded-lg hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap shrink-0"
          >
            Schedule Consultation
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section (SANS-inspired Deep Midnight Navy Authority) */}
        <section className="bg-[#0F1D31] text-white border-b border-slate-800 pt-14 pb-16">
          <div className="max-w-7xl mx-auto px-6">
            {/* 2-Column Stretch Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Left Column: Proposition & Brand Placeholder Switcher */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                <div>
                  {/* Unboxed Institutional Kicker */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-5">
                    <span className="font-mono font-semibold text-[#06BCCD]">
                      SECURE TODAY · GROW TOMORROW
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Cybersecurity & Software Engineering Practice</span>
                    <span aria-hidden="true">·</span>
                    <span>Mumbai, India</span>
                  </div>

                  {/* Dominant Hero Display Headline */}
                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.12] text-balance">
                    Enterprise Cybersecurity Operations & Custom Web Software
                    Solutions
                  </h1>

                  <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    Your trusted corporate technology partner for manual
                    penetration testing, proactive threat intelligence, and
                    secure-by-design custom web applications built to scale
                    without operational risk.
                  </p>

                  {/* Primary CTA + Secondary Action */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#06BCCD] text-[#0F1D31] text-sm font-bold hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Schedule Executive Consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <a
                      href="#scope-calculator"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-700 bg-[#162740]/80 text-white text-sm font-semibold hover:bg-[#162740] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Configure Engagement Scope</span>
                    </a>
                  </div>
                </div>

                {/* Live Mumbai Operations Weather (server-cached WeatherAPI) */}
                <WeatherStatus initialCity="Mumbai" />

                {/* Live Brand Name & Domain Placeholder Customizer Box */}
                <div className="rounded-xl bg-[#162740]/90 border border-slate-700/80 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-[#06BCCD]">
                        BRAND IDENTITY PLACEHOLDER MODE
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Active Brand Display:{' '}
                        <strong className="text-white font-mono">
                          {brandConfig.companyName}
                        </strong>{' '}
                        · Domain:{' '}
                        <span className="font-mono text-slate-300">
                          {brandConfig.domainName}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setIsBrandCustomizerOpen(!isBrandCustomizerOpen)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-600 bg-[#0F1D31] text-xs font-semibold text-slate-200 hover:border-[#06BCCD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Settings2 className="w-3.5 h-3.5 text-[#06BCCD]" />
                      <span>
                        {isBrandCustomizerOpen
                          ? 'Hide Brand Previewer'
                          : 'Test Candidate Business Name'}
                      </span>
                    </button>
                  </div>

                  {isBrandCustomizerOpen && (
                    <div className="mt-4 pt-4 border-t border-slate-700/80 space-y-4">
                      <p className="text-xs text-slate-300 leading-relaxed">
                        While you are finalizing your company registration and
                        domain purchase, test how candidate names render across
                        the header, proposals, and legal sign-offs:
                      </p>

                      {/* 1-Click Preset Candidates */}
                      <div className="flex flex-wrap gap-2">
                        {CANDIDATE_BRAND_PRESETS.map((preset) => {
                          const isCurrent =
                            brandConfig.companyName === preset.name;
                          return (
                            <button
                              key={preset.name}
                              type="button"
                              onClick={() =>
                                applyBrandIdentity(preset.name, preset.domain)
                              }
                              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#06BCCD] text-[#0F1D31] border-[#06BCCD] font-bold'
                                  : 'bg-[#0F1D31] text-slate-300 border-slate-700 hover:border-slate-500'
                              }`}
                            >
                              {preset.name}
                            </button>
                          );
                        })}
                      </div>

                      {/* Custom Name & Domain Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                        <div className="sm:col-span-5">
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Custom Business Name
                          </label>
                          <input
                            type="text"
                            value={customNameInput}
                            onChange={(e) => setCustomNameInput(e.target.value)}
                            placeholder="Enter candidate business name..."
                            className="w-full px-3 py-2 rounded-lg bg-[#0F1D31] border border-slate-700 text-xs text-white focus:outline-none focus:border-[#06BCCD]"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] text-slate-400 mb-1">
                            Candidate Domain
                          </label>
                          <input
                            type="text"
                            value={customDomainInput}
                            onChange={(e) =>
                              setCustomDomainInput(e.target.value)
                            }
                            placeholder="example-domain.com"
                            className="w-full px-3 py-2 rounded-lg bg-[#0F1D31] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-[#06BCCD]"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <button
                            type="button"
                            onClick={() =>
                              applyBrandIdentity(
                                customNameInput,
                                customDomainInput
                              )
                            }
                            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#06BCCD] text-[#0F1D31] text-xs font-bold hover:bg-[#06BCCD]/90 transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Apply Live</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Interactive Enterprise Architecture Command Card (Stretches lg:h-full) */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-[#162740] border border-slate-700/90 p-6 sm:p-7 lg:h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-700/80">
                    <div>
                      <p className="text-xs font-mono text-[#06BCCD]">
                        OPERATIONAL CAPABILITY MATRIX
                      </p>
                      <h2 className="text-base font-bold text-white mt-0.5">
                        Defense-in-Depth & Software Stack
                      </h2>
                    </div>
                    <Terminal className="w-5 h-5 text-[#06BCCD] shrink-0" />
                  </div>

                  {/* Layer Selector Tabs */}
                  <div
                    role="tablist"
                    aria-label="Inspect operational architecture layers"
                    className="mt-4 grid grid-cols-3 gap-1.5 p-1 bg-[#0F1D31] rounded-lg border border-slate-800"
                  >
                    {HERO_ARCHITECTURE_LAYERS.map((layer, index) => {
                      const active = layer.id === activeHeroLayerId;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveHeroLayerId(layer.id)}
                          className={`px-2.5 py-2 rounded text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                            active
                              ? 'bg-[#06BCCD] text-[#0F1D31] font-bold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          0{index + 1}.{' '}
                          {index === 0
                            ? 'Offensive VAPT'
                            : index === 1
                            ? 'Web & Software'
                            : 'Threat Intel'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Layer Details */}
                  <div className="mt-5">
                    <p className="text-xs font-mono text-[#06BCCD]">
                      {activeHeroLayer.code}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {activeHeroLayer.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {activeHeroLayer.summary}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {activeHeroLayer.specs.map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#0F1D31]/90 border border-slate-800 text-xs"
                        >
                          <span className="text-slate-400">{spec.label}</span>
                          <span className="font-mono font-semibold text-white text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-300">
                    Principal Architect Verified
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectScopePreset(
                        activeHeroLayer.preset,
                        activeHeroLayer.title
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06BCCD] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Load Layer in Calculator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Institutional Standards & SLA Strip Below Hero Split */}
            <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 rounded-xl bg-[#162740]/60 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Application & API Security</span>
                  <Shield className="w-4 h-4 text-[#06BCCD]" />
                </div>
                <p className="text-base font-bold font-mono text-white">
                  OWASP Top 10 & ASVS
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Burp Suite & OWASP ZAP manual zero-false-positive triage
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#162740]/60 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Threat Intelligence & Malware</span>
                  <Lock className="w-4 h-4 text-[#06BCCD]" />
                </div>
                <p className="text-base font-bold font-mono text-white">
                  MITRE ATT&CK & OSINT
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Threat.Zone, VirusTotal & Honeypot adversary TTP correlation
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#162740]/60 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Cloud & Container Hardening</span>
                  <Layers className="w-4 h-4 text-[#06BCCD]" />
                </div>
                <p className="text-base font-bold font-mono text-white">
                  AquaSec Trivy & NIST CSF
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Container image & Infrastructure-as-Code vulnerability UI
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#162740]/60 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Custom Web & Software Engineering</span>
                  <Code2 className="w-4 h-4 text-[#06BCCD]" />
                </div>
                <p className="text-base font-bold font-mono text-white">
                  Secure-by-Design SDLC
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Custom web applications, IAM governance & technical support
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services & Practice Divisions Showcase */}
        <ServicesShowcase onSelectScopePreset={handleSelectScopePreset} />

        {/* Interactive Security & Software Scope Assessment Calculator */}
        <ScopeCalculator
          scopeConfig={scopeConfig}
          activePresetLabel={activePresetLabel}
          onChangeScopeConfig={(updated, label) => {
            setScopeConfig(updated);
            if (label) setActivePresetLabel(label);
          }}
          onTransferToContact={handleTransferToContact}
          brandName={brandConfig.companyName}
        />

        {/* Verified Case Studies & Principal Architect Leadership Credentials */}
        <CaseStudiesAndLeadership
          brandName={brandConfig.companyName}
          onRequestSimilarEngagement={handleRequestSimilarEngagement}
        />

        {/* Searchable Industry Insights & Threat Advisory Blog */}
        <InsightsBlog />

        {/* Client Consultation Booking & Priority Incident Contact Router */}
        <ContactAndIncidentRouter
          brandName={brandConfig.companyName}
          attachedScopeSummary={attachedScopeSummary}
          practiceArea={preselectedPillar}
          onChangePracticeArea={setPreselectedPillar}
          onClearAttachedScope={() => setAttachedScopeSummary('')}
        />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#0F1D31] text-slate-300 border-t border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
            <div className="md:col-span-5 space-y-3">
              <p className="text-lg font-bold text-white tracking-tight font-display">
                {brandConfig.companyName}
              </p>
              <p className="text-xs font-mono text-[#06BCCD]">
                {brandConfig.domainName} · {brandConfig.tagline}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Enterprise Cybersecurity Solutions and Custom Web & Software
                Solutions Provider. Headquartered in{' '}
                {CORPORATE_CONTACT_INFO.headquarters}.
              </p>
              <p className="pt-1 text-xs font-mono text-slate-400">
                SECURITY · INNOVATION · RELIABILITY
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <p className="font-semibold text-white">Practice Navigation</p>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#services" className="hover:text-white">
                    01. Services & Practice Matrix
                  </a>
                </li>
                <li>
                  <a href="#scope-calculator" className="hover:text-white">
                    02. Scope Assessment Calculator
                  </a>
                </li>
                <li>
                  <a href="#case-studies" className="hover:text-white">
                    03. Operational Case Studies
                  </a>
                </li>
                <li>
                  <a href="#leadership" className="hover:text-white">
                    04. Principal Architect & Credentials
                  </a>
                </li>
                <li>
                  <a href="#insights" className="hover:text-white">
                    05. Threat Advisories & Insights Blog
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    06. Consultation & Incident Dispatch
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs">
              <p className="font-semibold text-white">
                Direct Corporate Contact
              </p>
              <p className="text-slate-400">
                Principal Architect:{' '}
                <strong className="text-slate-200">
                  {CORPORATE_CONTACT_INFO.principalArchitect}
                </strong>
              </p>
              <p className="font-mono text-slate-300 tabular-nums">
                Phone / WhatsApp:{' '}
                <a
                  href={CORPORATE_CONTACT_INFO.phoneHref}
                  className="text-[#06BCCD] hover:underline"
                >
                  {CORPORATE_CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p className="font-mono text-slate-300">
                Email:{' '}
                <a
                  href={`mailto:${CORPORATE_CONTACT_INFO.email}`}
                  className="text-[#06BCCD] hover:underline"
                >
                  {CORPORATE_CONTACT_INFO.email}
                </a>
              </p>
              <p className="text-slate-400">
                LinkedIn:{' '}
                <a
                  href={CORPORATE_CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:underline"
                >
                  {CORPORATE_CONTACT_INFO.linkedinDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {brandConfig.companyName}. All rights
              reserved.
            </p>
            <p>
              Mumbai, Maharashtra, India · Enterprise Cybersecurity & Digital
              Solutions
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
