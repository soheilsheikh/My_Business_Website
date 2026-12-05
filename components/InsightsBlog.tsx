'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  BookOpen,
  Plus,
  X,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import {
  INITIAL_ADVISORY_ARTICLES,
  AdvisoryArticle,
} from '@/lib/enterprise-data';

const STORAGE_KEY_ARTICLES = 'enterprise_cyber_advisory_articles_v1';

export default function InsightsBlog() {
  const [articles, setArticles] = useState<AdvisoryArticle[]>(
    INITIAL_ADVISORY_ARTICLES
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<AdvisoryArticle | null>(
    null
  );
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [copiedTakeaways, setCopiedTakeaways] = useState(false);

  // New Article Draft Form State
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] = useState<
    AdvisoryArticle['category']
  >('Offensive Security');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftTakeaway, setDraftTakeaway] = useState('');
  const [draftFramework, setDraftFramework] = useState('OWASP Top 10');
  const [draftError, setDraftError] = useState('');

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_ARTICLES);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setArticles(parsed);
          }
        }
      } catch {
        // ignore storage errors
      }
    });
  }, []);

  const categories = [
    'ALL',
    'Offensive Security',
    'Threat Intelligence',
    'DevSecOps & Cloud',
    'Secure Software Engineering',
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'ALL' || article.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.referenceCode.toLowerCase().includes(query) ||
      article.frameworksReferenced.some((f) =>
        f.toLowerCase().includes(query)
      );
    return matchesCategory && matchesSearch;
  });

  const handlePublishAdvisory = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      draftTitle.trim().length < 8 ||
      draftSummary.trim().length < 15 ||
      draftBody.trim().length < 20
    ) {
      setDraftError(
        'Please provide a complete title, executive summary, and technical analysis body.'
      );
      return;
    }

    const newArticle: AdvisoryArticle = {
      id: `adv-custom-${Date.now()}`,
      referenceCode: `ADVISORY · RES-${Math.floor(500 + Math.random() * 400)}`,
      title: draftTitle.trim(),
      category: draftCategory,
      publishedAt: 'December 2026',
      readTime: '5 min read',
      authorRole: 'Principal Security Architect',
      summary: draftSummary.trim(),
      technicalSections: [
        {
          heading: 'Technical Analysis & Operational Findings',
          body: draftBody.trim(),
        },
      ],
      keyTakeaways: [
        draftTakeaway.trim() ||
          'Enforce defense-in-depth verification and manual penetration testing validation across all exposed surfaces.',
      ],
      frameworksReferenced: [draftFramework.trim() || 'OWASP Top 10'],
    };

    const updated = [newArticle, ...articles];
    setArticles(updated);
    try {
      localStorage.setItem(STORAGE_KEY_ARTICLES, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setDraftTitle('');
    setDraftSummary('');
    setDraftBody('');
    setDraftTakeaway('');
    setDraftError('');
    setIsPublishModalOpen(false);
    setActiveArticle(newArticle);
  };

  const handleCopyArticleTakeaways = async (article: AdvisoryArticle) => {
    const text = [
      `${article.referenceCode} — ${article.title}`,
      `Category: ${article.category} · ${article.publishedAt}`,
      '',
      'Key Technical Takeaways:',
      ...article.keyTakeaways.map((t, idx) => `${idx + 1}. ${t}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTakeaways(true);
      setTimeout(() => setCopiedTakeaways(false), 2500);
    } catch {
      setCopiedTakeaways(true);
      setTimeout(() => setCopiedTakeaways(false), 2500);
    }
  };

  return (
    <section
      id="insights"
      className="py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0284C7] tracking-wide mb-2">
              Threat Intelligence Briefings · Engineering Research
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1D31] tracking-tight text-balance">
              Industry Insights & Security Advisories
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Technical research, vulnerability triage protocols, and software
              architecture briefings authored by our security and engineering
              practice.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftError('');
              setIsPublishModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#06BCCD]" />
            <span>Publish Technical Advisory</span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Interactive Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter insights by domain"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white rounded-lg border border-slate-200"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F1D31] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'ALL' ? 'All Advisories' : cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search OWASP, MITRE, Trivy, Honeypot..."
              aria-label="Search industry insights"
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="mt-10 rounded-xl bg-white border border-slate-200 p-12 text-center">
            <p className="text-base font-bold text-[#0F1D31]">
              No technical advisories matched your current filter
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search query or switching back to All Advisories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors cursor-pointer"
            >
              Reset Advisory Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors p-7"
              >
                <div>
                  {/* Zero-Pill Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pb-4 mb-4 border-b border-slate-200">
                    <span className="font-mono font-semibold text-[#0F1D31] tabular-nums">
                      {article.referenceCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#0284C7]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F1D31] tracking-tight text-balance">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {article.summary}
                  </p>

                  {/* Unboxed Referenced Frameworks */}
                  <p className="mt-5 text-xs text-slate-500">
                    <strong className="text-slate-700">
                      Referenced Standards:{' '}
                    </strong>
                    <span className="font-mono">
                      {article.frameworksReferenced.join(' · ')}
                    </span>
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    By {article.authorRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F1D31] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Full Technical Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Full Technical Brief Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl rounded-xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 my-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0F1D31]">
                    {activeArticle.referenceCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0284C7] font-medium">
                    {activeArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <h3
                  id="reader-modal-title"
                  className="mt-2 text-2xl font-bold text-[#0F1D31] tracking-tight text-balance"
                >
                  {activeArticle.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Authored by {activeArticle.authorRole} · Referenced Standards:{' '}
                  <span className="font-mono">
                    {activeArticle.frameworksReferenced.join(' / ')}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close advisory reader"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-[#0F1D31] mb-1">
                  Executive Abstract
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeArticle.summary}
                </p>
              </div>

              {activeArticle.technicalSections.map((sec, idx) => (
                <div key={idx}>
                  <h4 className="text-base font-bold text-[#0F1D31] mb-2">
                    {sec.heading}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}

              <div className="p-5 rounded-xl bg-[#0F1D31] text-white">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
                  <p className="text-xs font-mono text-[#06BCCD]">
                    KEY DEFENSIVE & ENGINEERING TAKEAWAYS
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyArticleTakeaways(activeArticle)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedTakeaways ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#06BCCD]" />
                        <span>Copied Checklist</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Checklist</span>
                      </>
                    )}
                  </button>
                </div>
                <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                  {activeArticle.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-[#06BCCD] font-bold">
                        0{i + 1}.
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors cursor-pointer"
              >
                Close Technical Advisory
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Publish New Technical Advisory Modal */}
      {isPublishModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 my-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono text-[#0284C7]">
                  EDITORIAL RESEARCH & THREAT BRIEFING PUBLISHER
                </p>
                <h3
                  id="publish-modal-title"
                  className="mt-1 text-xl font-bold text-[#0F1D31]"
                >
                  Publish New Industry Insight or Threat Advisory
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsPublishModalOpen(false)}
                aria-label="Close publish modal"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishAdvisory} className="mt-6 space-y-4">
              {draftError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {draftError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Advisory Headline
                </label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="e.g., Mitigating Broken Object Level Authorization in Microservice APIs"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Practice Category
                  </label>
                  <select
                    value={draftCategory}
                    onChange={(e) =>
                      setDraftCategory(
                        e.target.value as AdvisoryArticle['category']
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-[#0284C7]"
                  >
                    <option value="Offensive Security">Offensive Security</option>
                    <option value="Threat Intelligence">
                      Threat Intelligence
                    </option>
                    <option value="DevSecOps & Cloud">DevSecOps & Cloud</option>
                    <option value="Secure Software Engineering">
                      Secure Software Engineering
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Primary Referenced Standard
                  </label>
                  <input
                    type="text"
                    value={draftFramework}
                    onChange={(e) => setDraftFramework(e.target.value)}
                    placeholder="e.g., OWASP API Top 10 · MITRE ATT&CK"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Executive Abstract (2–3 sentences)
                </label>
                <textarea
                  rows={2}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  placeholder="Summarize the security problem or software engineering insight for CISOs and technical leaders..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Technical Analysis & Remediation Body
                </label>
                <textarea
                  rows={4}
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  placeholder="Detail the vulnerability mechanism, testing methodology, or software architecture pattern..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Primary Actionable Takeaway
                </label>
                <input
                  type="text"
                  value={draftTakeaway}
                  onChange={(e) => setDraftTakeaway(e.target.value)}
                  placeholder="e.g., Validate object-level ownership on every authenticated API controller"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPublishModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0F1D31] text-white text-xs font-semibold hover:bg-[#1D2E46] transition-colors cursor-pointer"
                >
                  Publish Advisory to Feed
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
