'use client';

import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  FileText,
  X,
  Send,
} from 'lucide-react';
import { CORPORATE_CONTACT_INFO } from '@/lib/enterprise-data';

interface ContactAndIncidentRouterProps {
  brandName: string;
  attachedScopeSummary: string;
  practiceArea: string;
  onChangePracticeArea: (area: string) => void;
  onClearAttachedScope: () => void;
}

interface SubmissionReceipt {
  referenceId: string;
  mode: 'consultation' | 'incident';
  fullName: string;
  organization: string;
  workEmail: string;
  phone: string;
  practiceArea: string;
  preferredWindow: string;
  incidentSeverity: string;
  message: string;
  attachedScope?: string;
  submittedAt: string;
}

const STORAGE_KEY_INQUIRIES = 'enterprise_cyber_inquiries_v1';

export default function ContactAndIncidentRouter({
  brandName,
  attachedScopeSummary,
  practiceArea,
  onChangePracticeArea,
  onClearAttachedScope,
}: ContactAndIncidentRouterProps) {
  const [routingMode, setRoutingMode] = useState<'consultation' | 'incident'>(
    'consultation'
  );
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredWindow, setPreferredWindow] = useState(
    'Within 48 Hours (Executive Discovery Call)'
  );
  const [incidentSeverity, setIncidentSeverity] = useState(
    'High — Active Vulnerability / Urgent Audit Deadline'
  );
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const [activeReceipt, setActiveReceipt] = useState<SubmissionReceipt | null>(
    null
  );
  const [recentSubmissions, setRecentSubmissions] = useState<
    SubmissionReceipt[]
  >([]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_INQUIRIES);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setRecentSubmissions(parsed);
          }
        }
      } catch {
        // ignore storage errors
      }
    });
  }, []);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanPhone = phone.replace(/[\s\-()]/g, '');

    if (fullName.trim().length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (organization.trim().length < 2) {
      setValidationError('Please enter your company or organization name.');
      return;
    }
    if (!emailRegex.test(workEmail.trim())) {
      setValidationError('Please enter a valid corporate or contact email address.');
      return;
    }
    if (cleanPhone.length < 7) {
      setValidationError(
        'Please provide a valid direct phone or WhatsApp contact number.'
      );
      return;
    }
    if (message.trim().length < 10 && !attachedScopeSummary) {
      setValidationError(
        'Please describe your project requirements, target assets, or security objective.'
      );
      return;
    }

    const prefix = routingMode === 'incident' ? 'INC-PRI' : 'RFP-ENG';
    const referenceId = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;

    const receipt: SubmissionReceipt = {
      referenceId,
      mode: routingMode,
      fullName: fullName.trim(),
      organization: organization.trim(),
      workEmail: workEmail.trim(),
      phone: phone.trim(),
      practiceArea,
      preferredWindow,
      incidentSeverity,
      message:
        message.trim() ||
        'Scope attached via Security & Software Scope Assessment Calculator.',
      attachedScope: attachedScopeSummary || undefined,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const updated = [receipt, ...recentSubmissions.slice(0, 4)];
    setRecentSubmissions(updated);
    try {
      localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setActiveReceipt(receipt);
    setFullName('');
    setOrganization('');
    setWorkEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-2">
              Client Consultation Booking · Priority Incident Routing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1D31] tracking-tight text-balance">
              Initiate a Security Engagement or Software Architecture Consultation
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Connect directly with our Principal Security Architect &
              engineering practice for penetration testing proposals, custom web
              application builds, or priority security incident advisories.
            </p>
          </div>

          {/* Routing Mode Switcher */}
          <div
            role="tablist"
            aria-label="Select contact routing channel"
            className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={routingMode === 'consultation'}
              onClick={() => {
                setRoutingMode('consultation');
                setValidationError('');
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                routingMode === 'consultation'
                  ? 'bg-[#0F1D31] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Scheduled Consultation / RFP
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={routingMode === 'incident'}
              onClick={() => {
                setRoutingMode('incident');
                setValidationError('');
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                routingMode === 'incident'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Priority Incident / Urgent Triage
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Corporate Headquarters & SLA Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-[#0F1D31] text-white border border-slate-800 p-7 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#06BCCD]">
                  DIRECT CORPORATE DISPATCH
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight">
                  {brandName} · Operations Desk
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  All technical scopes and security inquiries are reviewed
                  directly by Principal Security Architect{' '}
                  <strong className="text-white">
                    {CORPORATE_CONTACT_INFO.principalArchitect}
                  </strong>{' '}
                  under strict non-disclosure protocols.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                <a
                  href={CORPORATE_CONTACT_INFO.phoneHref}
                  className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#162740]/90 border border-slate-700/80 hover:border-[#06BCCD] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#06BCCD] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">
                      Direct Voice & WhatsApp Hotline
                    </p>
                    <p className="text-sm font-mono font-bold text-white mt-0.5 tabular-nums">
                      {CORPORATE_CONTACT_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CORPORATE_CONTACT_INFO.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#162740]/90 border border-slate-700/80 hover:border-[#06BCCD] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#06BCCD] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">
                      Official Security & RFP Dispatch Email
                    </p>
                    <p className="text-sm font-mono font-bold text-white mt-0.5 break-all">
                      {CORPORATE_CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CORPORATE_CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3.5 p-3.5 rounded-lg bg-[#162740]/90 border border-slate-700/80 hover:border-[#06BCCD] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <ExternalLink className="w-4 h-4 text-[#06BCCD] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">
                        Verified Executive Network
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {CORPORATE_CONTACT_INFO.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#162740]/50 border border-slate-800">
                  <MapPin className="w-4 h-4 text-[#06BCCD] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">
                      Primary Operations Base
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {CORPORATE_CONTACT_INFO.headquarters}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Remote & On-Site Enterprise Engagements Worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* SLA Response Matrix */}
              <div className="pt-4 border-t border-slate-800 text-xs space-y-2">
                <p className="font-semibold text-slate-200">
                  Standard Response Level Agreements (SLA)
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>Scheduled Consultation & RFP Scoping</span>
                  <span className="font-mono text-[#06BCCD] tabular-nums">
                    &lt; 12 Business Hrs
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Priority Incident & Vulnerability Triage</span>
                  <span className="font-mono text-amber-400 tabular-nums">
                    &lt; 2 Hours Mobilization
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Logged Inquiries Box */}
            {recentSubmissions.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold text-[#0F1D31] mb-3">
                  Session Logged Engagement Dispatches ({recentSubmissions.length})
                </p>
                <div className="space-y-2.5">
                  {recentSubmissions.map((item) => (
                    <div
                      key={item.referenceId}
                      className="p-3 rounded-lg bg-white border border-slate-200 text-xs flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-mono font-bold text-[#0F1D31]">
                          {item.referenceId}
                        </p>
                        <p className="text-slate-600 truncate max-w-52">
                          {item.organization} · {item.practiceArea}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveReceipt(item)}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[#0F1D31] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View Receipt
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Validated Corporate Form or Active Receipt */}
          <div className="lg:col-span-7">
            {activeReceipt ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-7 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-mono font-bold text-emerald-700">
                        DISPATCH CONFIRMED · REF {activeReceipt.referenceId}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-[#0F1D31]">
                        {activeReceipt.mode === 'incident'
                          ? 'Priority Incident Triage Ticket Logged'
                          : 'Executive Consultation & Proposal Request Logged'}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Logged at {activeReceipt.submittedAt} for{' '}
                        {activeReceipt.organization}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-white p-5 rounded-lg border border-slate-200">
                  <div>
                    <p className="text-slate-400">Primary Contact</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {activeReceipt.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Organization</p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {activeReceipt.organization}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Corporate Email & Phone</p>
                    <p className="font-mono text-slate-800 mt-0.5">
                      {activeReceipt.workEmail} · {activeReceipt.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Practice Division</p>
                    <p className="font-semibold text-[#0284C7] mt-0.5">
                      {activeReceipt.practiceArea}
                    </p>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                    <p className="text-slate-400">
                      {activeReceipt.mode === 'incident'
                        ? 'Incident Severity Classification'
                        : 'Requested Consultation Window'}
                    </p>
                    <p className="font-semibold text-slate-900 mt-0.5">
                      {activeReceipt.mode === 'incident'
                        ? activeReceipt.incidentSeverity
                        : activeReceipt.preferredWindow}
                    </p>
                  </div>
                </div>

                {activeReceipt.attachedScope && (
                  <div className="p-4 rounded-lg bg-[#0F1D31] text-white text-xs font-mono whitespace-pre-line leading-relaxed">
                    {activeReceipt.attachedScope}
                  </div>
                )}

                <div className="p-4 rounded-lg bg-white border border-slate-200 text-xs">
                  <p className="font-semibold text-slate-700 mb-1">
                    Project Context / Technical Notes
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    {activeReceipt.message}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CORPORATE_CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `[${activeReceipt.referenceId}] ${activeReceipt.practiceArea} - ${activeReceipt.organization}`
                    )}&body=${encodeURIComponent(
                      `Reference ID: ${activeReceipt.referenceId}\nContact: ${activeReceipt.fullName} (${activeReceipt.organization})\nPhone: ${activeReceipt.phone}\nPractice Area: ${activeReceipt.practiceArea}\n\n${
                        activeReceipt.attachedScope
                          ? activeReceipt.attachedScope + '\n\n'
                          : ''
                      }Notes:\n${activeReceipt.message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#06BCCD]" />
                    <span>Also Send Copy via Default Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveReceipt(null)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={validateAndSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-6"
              >
                {/* Mode Banner */}
                <div className="pb-5 border-b border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono font-semibold text-[#0284C7]">
                      {routingMode === 'incident'
                        ? 'PRIORITY INCIDENT & VULNERABILITY ROUTING'
                        : 'EXECUTIVE CONSULTATION & PROPOSAL REQUEST'}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#0F1D31]">
                      {routingMode === 'incident'
                        ? 'Report an Urgent Security Requirement'
                        : 'Schedule a Technical Scoping & Discovery Briefing'}
                    </h3>
                  </div>
                  <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                </div>

                {/* Attached Scope Banner if present */}
                {attachedScopeSummary && (
                  <div className="p-4 rounded-lg bg-[#0F1D31] text-white border border-slate-800">
                    <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#06BCCD]">
                        <FileText className="w-3.5 h-3.5" />
                        <span>ATTACHED TECHNICAL SCOPE BLUEPRINT</span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearAttachedScope}
                        aria-label="Detach scope blueprint"
                        className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
                      {attachedScopeSummary}
                    </pre>
                  </div>
                )}

                {/* Error Feedback (Color + Icon + Explicit Text Label) */}
                {validationError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 font-medium"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>Validation Error: {validationError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Vikram Mehta"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g., Horizon FinTech Pvt. Ltd."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Work Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Direct Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-practice"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Primary Practice Division
                    </label>
                    <select
                      id="contact-practice"
                      value={practiceArea}
                      onChange={(e) => onChangePracticeArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                    >
                      <option value="Cybersecurity & Penetration Testing">
                        01. Security Assessments & Penetration Testing
                      </option>
                      <option value="Custom Web & Software Engineering">
                        02. Custom Web Applications & Enterprise Software
                      </option>
                      <option value="Threat Intelligence & Malware Analysis">
                        03. Threat Intelligence, Malware Research & Risk
                      </option>
                      <option value="Cloud, Container & DevSecOps">
                        04. Cloud Computing, Container Security & Trivy DevSecOps
                      </option>
                      <option value="Identity & Access Management (IAM) & Network">
                        05. Identity & Access Management (IAM) & Network Solutions
                      </option>
                      <option value="Full-Stack Secure Web & Cybersecurity Transformation">
                        06. Unified Cybersecurity + Custom Software Build
                      </option>
                    </select>
                  </div>

                  {routingMode === 'consultation' ? (
                    <div>
                      <label
                        htmlFor="contact-window"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Preferred Consultation Window
                      </label>
                      <select
                        id="contact-window"
                        value={preferredWindow}
                        onChange={(e) => setPreferredWindow(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                      >
                        <option value="Within 48 Hours (Executive Discovery Call)">
                          Within 48 Hours (Executive Discovery Call)
                        </option>
                        <option value="This Week (Technical Scoping Session)">
                          This Week (Technical Scoping Session)
                        </option>
                        <option value="Next Quarter Planning / Formal RFP">
                          Next Quarter Planning / Formal RFP
                        </option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="contact-severity"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Incident / Urgency Classification
                      </label>
                      <select
                        id="contact-severity"
                        value={incidentSeverity}
                        onChange={(e) => setIncidentSeverity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                      >
                        <option value="Critical — Suspected Active Compromise / Malware Triage">
                          Critical — Suspected Active Compromise / Malware Triage
                        </option>
                        <option value="High — Active Vulnerability / Urgent Audit Deadline">
                          High — Active Vulnerability / Urgent Audit Deadline
                        </option>
                        <option value="Elevated — Emergency Pre-Release Penetration Test">
                          Elevated — Emergency Pre-Release Penetration Test
                        </option>
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Technical Scope, Target Infrastructure & Objectives *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Specify target domains/subdomains, application stack, compliance deadlines, or custom software requirements..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11px] text-slate-500">
                    Protected by mutual confidentiality · Direct dispatch to
                    Mumbai Operations
                  </p>
                  <button
                    type="submit"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      routingMode === 'incident'
                        ? 'bg-amber-600 text-white hover:bg-amber-700'
                        : 'bg-[#0F1D31] text-white hover:bg-[#1D2E46]'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5 text-[#06BCCD]" />
                    <span>
                      {routingMode === 'incident'
                        ? 'Dispatch Priority Incident Ticket'
                        : 'Submit Consultation & Proposal Request'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
