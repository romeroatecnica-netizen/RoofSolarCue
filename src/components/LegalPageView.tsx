import React, { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Info, Mail, Send, ShieldCheck } from 'lucide-react';
import { CONTACT_EMAIL, PRIVACY_POLICY_URL } from '../config/seo';
import { LegalPageKey, SupportedLang } from '../config/site';
import { LEGAL_TRANSLATIONS } from '../lib/legalTranslations';

interface LegalPageViewProps {
  page: LegalPageKey;
  lang: SupportedLang;
  canManageCookies: boolean;
  onBackToSimulator: () => void;
  onOpenCookieSettings: () => void;
  onNavigatePage: (page: LegalPageKey) => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  page,
  lang,
  canManageCookies,
  onBackToSimulator,
  onOpenCookieSettings,
  onNavigatePage,
}) => {
  const copy = LEGAL_TRANSLATIONS[lang];
  const [topic, setTopic] = useState(copy.contactPage.topics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(LEGAL_TRANSLATIONS[lang].contactPage.topics[0]);
  }, [lang]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[RoofSolarCue] ${topic} — ${name || 'User'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply-To: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <article className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
        <button
          type="button"
          onClick={onBackToSimulator}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.nav.backToSimulator}</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
          {(['about', 'privacy', 'cookies', 'legal', 'contact'] as LegalPageKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onNavigatePage(key)}
              className={`cursor-pointer hover:text-[#1E40AF] ${
                page === key ? 'font-bold text-[#1E40AF] underline' : ''
              }`}
            >
              {copy.nav[key]}
            </button>
          ))}
        </div>
      </div>

      {page === 'about' && (
        <div className="mt-6 space-y-5">
          <header>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {copy.aboutPage.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] mt-1.5">
              {copy.aboutPage.subtitle}
            </p>
          </header>

          <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
            {copy.aboutPage.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <section className="pt-4 border-t border-[#E2E8F0]">
            <h2 className="text-lg font-bold text-[#0F172A] mb-3">
              {copy.aboutPage.methodologyTitle}
            </h2>
            <ul className="space-y-2 text-sm text-[#334155]">
              {copy.aboutPage.methodologyPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-1" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                {copy.aboutPage.methodologicalNoteTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#334155] mt-1 leading-relaxed">
                {copy.aboutPage.methodologicalNote}
              </p>
            </div>
          </section>
        </div>
      )}

      {page === 'privacy' && (
        <div className="mt-6 space-y-6">
          <header>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {copy.privacyPage.title}
            </h1>
            <p className="text-sm text-[#475569] mt-1.5">{copy.privacyPage.subtitle}</p>
            <p className="text-xs text-[#64748B] mt-1">{copy.lastUpdated}</p>
          </header>

          <div className="space-y-5">
            {copy.privacyPage.sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">{sec.heading}</h2>
                <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">{sec.body}</p>
              </section>
            ))}

            <section className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <h2 className="text-base font-bold text-[#0F172A]">
                {copy.privacyPage.parentPolicyHeading}
              </h2>
              <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">
                {copy.privacyPage.parentPolicyBody}
              </p>
              <div className="mt-3">
                <a
                  href={PRIVACY_POLICY_URL}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  <span>{copy.privacyPage.parentPolicyLinkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </div>
      )}

      {page === 'cookies' && (
        <div className="mt-6 space-y-5">
          <header>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {copy.cookiesPage.title}
            </h1>
            <p className="text-sm text-[#475569] mt-1.5">{copy.cookiesPage.subtitle}</p>
            <p className="text-xs text-[#64748B] mt-1">{copy.lastUpdated}</p>
          </header>

          <p className="text-sm text-[#334155] leading-relaxed">{copy.cookiesPage.intro}</p>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{copy.cookiesPage.noTrackingNotice}</span>
          </div>

          <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#0F172A]">
                <tr>
                  {copy.cookiesPage.tableHeaders.map((h, i) => (
                    <th key={i} className="p-3 text-start font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                {copy.cookiesPage.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="p-3 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {canManageCookies && (
            <div>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                {copy.cookiesPage.manageBtn}
              </button>
            </div>
          )}
        </div>
      )}

      {page === 'legal' && (
        <div className="mt-6 space-y-6">
          <header>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {copy.legalPage.title}
            </h1>
            <p className="text-sm text-[#475569] mt-1.5">{copy.legalPage.subtitle}</p>
            <p className="text-xs text-[#64748B] mt-1">{copy.lastUpdated}</p>
          </header>

          <section className="border border-[#E2E8F0] rounded-xl overflow-hidden">
            <div className="bg-[#F8FAFC] px-4 py-3 border-b border-[#E2E8F0]">
              <h2 className="text-sm font-bold text-[#0F172A]">
                {copy.legalPage.identityTitle}
              </h2>
            </div>
            <dl className="divide-y divide-[#E2E8F0] text-sm">
              {copy.legalPage.identityRows.map(([k, v], idx) => (
                <div key={idx} className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-semibold text-[#475569]">{k}</dt>
                  <dd className="sm:col-span-2 text-[#0F172A]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="space-y-4">
            {copy.legalPage.sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">{sec.heading}</h2>
                <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      )}

      {page === 'contact' && (
        <div className="mt-6 space-y-6">
          <header>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {copy.contactPage.title}
            </h1>
            <p className="text-sm text-[#475569] mt-1.5">{copy.contactPage.subtitle}</p>
          </header>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <h2 className="text-sm font-bold text-[#0F172A]">{copy.contactPage.reasonsTitle}</h2>
            <ul className="list-disc ps-5 space-y-1.5 text-sm text-[#334155]">
              {copy.contactPage.reasons.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{copy.contactPage.directEmailLabel}</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4 border-t border-[#E2E8F0] pt-5">
            <h2 className="text-lg font-bold text-[#0F172A]">{copy.contactPage.formTitle}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  {copy.contactPage.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A]"
                >
                  {copy.contactPage.topics.map((tp) => (
                    <option key={tp} value={tp}>
                      {tp}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  {copy.contactPage.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  {copy.contactPage.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#0F172A] mb-1">
                {copy.contactPage.messageLabel}
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.contactPage.submitBtn}</span>
            </button>

            {submitted && (
              <p className="text-xs font-medium text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg px-3 py-2">
                {copy.contactPage.sentNotice}
              </p>
            )}
          </form>
        </div>
      )}
    </article>
  );
};
