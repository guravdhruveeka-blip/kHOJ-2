'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useInnovations } from '@/context/InnovationsContext';
import { demoAnnouncementInnovations } from '@/data/mockAnnouncements';
import { Innovation, IncubatorUpdateStatus } from '@/types/innovategram';
import {
  Sparkles,
  MapPin,
  Calendar,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Send,
  Shield,
  User,
  X,
  Check,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

export const IncubatorAnnouncementsPanel: React.FC = () => {
  const { language, t, tSector, tStage } = useLanguage();
  const {
    innovations,
    savedIds,
    toggleSave,
    connectionRequests,
    addConnectionRequest,
    viewedInnovationIds,
    markInnovationViewed
  } = useInnovations();

  const [orgName, setOrgName] = useState('National Innovation Foundation (NIF)');
  const [selectedItem, setSelectedItem] = useState<Innovation | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [requesterName, setRequesterName] = useState('Dr. Anand Verma');
  const [purpose, setPurpose] = useState<any>('Incubation');
  const [message, setMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedOrg = localStorage.getItem('innovategram_stakeholder_org');
      if (storedOrg) setOrgName(storedOrg);
    }
  }, []);

  // Combine newly submitted real innovations + the 3 fictional demonstration updates
  const rankedUpdates = useMemo(() => {
    const newSubmissions = innovations.filter(i => !i.isSampleData);
    const combined = [...newSubmissions, ...demoAnnouncementInnovations];

    const scoreItem = (item: Innovation) => {
      let score = 0;
      if (!item.isSampleData) score += 10;
      if (item.location.state === 'Gujarat') score += 3;
      if (
        item.sector === 'Agriculture' ||
        item.sector === 'Water and Sanitation' ||
        item.sector === 'Renewable Energy' ||
        item.sector === 'Assistive Technology' ||
        item.sector === 'Healthcare'
      ) {
        score += 2;
      }
      if (item.stage === 'Prototype' || item.stage === 'Idea') score += 1;
      return score;
    };

    return combined.sort((a, b) => {
      const diff = scoreItem(b) - scoreItem(a);
      if (diff !== 0) return diff;
      return b.submissionDate.localeCompare(a.submissionDate);
    });
  }, [innovations]);

  const getUpdateStatus = (id: string): IncubatorUpdateStatus => {
    if (connectionRequests.some(req => req.innovationId === id)) {
      return 'Interest Expressed';
    }
    if (savedIds.includes(id)) {
      return 'Saved';
    }
    if (viewedInnovationIds.includes(id)) {
      return 'Viewed';
    }
    return 'New Innovation';
  };

  const handleOpenInnovation = (item: Innovation) => {
    markInnovationViewed(item.id);
    setSelectedItem(item);
    setShowContactForm(false);
    setContactSent(false);
    setMessage('');
  };

  const handleExpressInterestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    addConnectionRequest({
      innovationId: selectedItem.id,
      innovationTitle: selectedItem.title.en,
      stakeholderName: requesterName,
      organization: orgName,
      stakeholderRole: 'Incubator Evaluator',
      stakeholderEmail: 'evaluator@incubator.org',
      stakeholderPhone: '+91 79267 •••••',
      purpose,
      message:
        message ||
        'Expressing institutional interest to evaluate and support this innovation.'
    });
    setContactSent(true);
    setShowContactForm(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-emerald-900/10 shadow-xs overflow-hidden">
      {/* Panel Header */}
      <div className="p-5 border-b border-emerald-900/10 bg-[#EAF5ED]/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#176B45] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#104C35] font-serif leading-tight">
              {t('newRelevantInnovationsHeading')}
            </h3>
            <p className="text-[11px] text-[#6B756E]">
              {language === 'gu'
                ? 'તમારી સંસ્થા માટે નવા અને સંબંધિત આવિષ્કારો'
                : language === 'hi'
                ? 'आपके संस्थान के लिए नए और प्रासंगिक नवाचार'
                : 'Recent & matched grassroots submissions'}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
          Demo Records
        </span>
      </div>

      {/* Vertically Stacked Innovation Update Cards */}
      <div className="p-4 space-y-3 max-h-[560px] overflow-y-auto">
        {rankedUpdates.map(item => {
          const updateStatus = getUpdateStatus(item.id);
          return (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-900/10 border-l-4 border-l-[#104C35] hover:bg-emerald-50/50 transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold bg-emerald-100 text-[#104C35] px-2 py-0.5 rounded">
                    {tSector(item.sector)}
                  </span>
                  <span className="text-[10px] font-medium bg-white border border-emerald-200 text-[#104C35] px-1.5 py-0.5 rounded">
                    {tStage(item.stage)}
                  </span>
                  {item.isSampleData && (
                    <span className="text-[10px] text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded font-semibold">
                      Demo
                    </span>
                  )}
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    updateStatus === 'Interest Expressed'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : updateStatus === 'Saved'
                      ? 'bg-amber-100 text-amber-900 border border-amber-200'
                      : updateStatus === 'Viewed'
                      ? 'bg-gray-100 text-gray-700'
                      : 'bg-[#104C35] text-white'
                  }`}
                >
                  {updateStatus}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#18251E] leading-snug">
                  {item.title[language] || item.title.en}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#6B756E] mt-1">
                  <span className="font-semibold text-[#104C35] flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{item.innovatorName || 'Grassroots Innovator'}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#176B45]" />
                    <span>
                      {item.location.district}, {item.location.state}
                    </span>
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-[#526058] space-y-1">
                <p className="line-clamp-1">
                  <strong className="text-[#18251E]">Problem:</strong>{' '}
                  {item.problem[language] || item.problem.en}
                </p>
                <p className="line-clamp-2">
                  {item.solution[language] || item.solution.en}
                </p>
              </div>

              <div className="pt-2 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#6B756E] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{item.submissionDate}</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenInnovation(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold bg-[#176B45] hover:bg-[#104C35] text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <span>{t('viewInnovationBtn')}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}

        <div className="p-2.5 bg-amber-50/80 border border-amber-200 rounded-xl text-[10px] text-amber-900 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
          <span>
            Entries marked Demo are fictional demonstration records. Private innovator contacts remain protected until consent is granted.
          </span>
        </div>
      </div>

      {/* MODAL: VIEW INNOVATION & INCUBATOR ACTIONS */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 space-y-5 shadow-2xl border border-emerald-900/20 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-emerald-900/10 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold bg-[#EAF5ED] text-[#104C35] px-2 py-0.5 rounded border border-emerald-200">
                    {selectedItem.id}
                  </span>
                  <span className="text-[10px] font-bold bg-emerald-100 text-[#104C35] px-2 py-0.5 rounded">
                    {tSector(selectedItem.sector)}
                  </span>
                  <span className="text-[10px] font-bold bg-gray-100 text-gray-800 px-2 py-0.5 rounded">
                    {tStage(selectedItem.stage)}
                  </span>
                  {selectedItem.isSampleData && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Demonstration Record
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#104C35] font-serif">
                  {selectedItem.title[language] || selectedItem.title.en}
                </h3>
                <p className="text-xs text-[#6B756E]">
                  Submitted: {selectedItem.submissionDate} • {selectedItem.location.villageOrTown},{' '}
                  {selectedItem.location.district}, {selectedItem.location.state}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {contactSent && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-950">
                <Check className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <p className="font-bold text-[#104C35]">Institutional Connection Request Logged!</p>
                  <p>Tracked in Contact Requests. Contact details stay protected until innovator consent.</p>
                </div>
              </div>
            )}

            {/* Supporting Photo if available */}
            {selectedItem.media[0]?.url && (
              <div className="rounded-2xl overflow-hidden border border-emerald-900/10 h-44 bg-emerald-50">
                <img
                  src={selectedItem.media[0].url}
                  alt={selectedItem.title.en}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Innovation Details */}
            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#6B756E]">Problem Addressed</span>
                <p className="text-[#18251E] leading-relaxed">
                  {selectedItem.problem[language] || selectedItem.problem.en}
                </p>
              </div>

              <div className="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200/60 space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#104C35]">Proposed Solution & Description</span>
                <p className="text-[#18251E] leading-relaxed">
                  {selectedItem.solution[language] || selectedItem.solution.en}
                </p>
              </div>
            </div>

            {/* Innovator Public Profile Info (Privacy Protected) */}
            <div className="p-4 bg-[#F8FAF7] rounded-2xl border border-emerald-900/10 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#104C35] flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#176B45]" />
                  <span>Innovator Information</span>
                </span>
                <span className="text-[10px] bg-white border border-emerald-200 px-2 py-0.5 rounded font-semibold text-[#104C35]">
                  Public Profile
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#18251E]">
                <p>
                  <span className="text-[#6B756E]">Name:</span>{' '}
                  <strong>{selectedItem.innovatorName || 'Grassroots Innovator'}</strong>
                </p>
                <p>
                  <span className="text-[#6B756E]">Location:</span>{' '}
                  <strong>
                    {selectedItem.location.villageOrTown}, {selectedItem.location.district}, {selectedItem.location.state}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#6B756E] pt-1">
                <Shield className="w-3.5 h-3.5 text-[#176B45] shrink-0" />
                <span>
                  Contact: <strong>{selectedItem.innovatorPhoneMasked || '+91 ••••• •••••'}</strong> (Protected until innovator consent)
                </span>
              </div>
            </div>

            {/* Express Institutional Interest Inline Form */}
            {showContactForm && (
              <form
                onSubmit={handleExpressInterestSubmit}
                className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-3 text-xs"
              >
                <h4 className="font-bold text-[#104C35]">Express Institutional Interest</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={requesterName}
                    onChange={e => setRequesterName(e.target.value)}
                    placeholder="Evaluator Name"
                    className="bg-white border border-emerald-900/15 rounded-xl p-2.5"
                  />
                  <select
                    value={purpose}
                    onChange={e => setPurpose(e.target.value)}
                    className="bg-white border border-emerald-900/15 rounded-xl p-2.5"
                  >
                    <option value="Incubation">Incubation</option>
                    <option value="Funding">Funding</option>
                    <option value="Testing & Validation">Testing & Validation</option>
                    <option value="Procurement">Procurement</option>
                    <option value="Research Collaboration">Research Collaboration</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Describe institutional support or mentorship offered..."
                  className="w-full bg-white border border-emerald-900/15 rounded-xl p-2.5"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="px-3 py-1.5 text-[#6B756E] font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#104C35] hover:bg-[#176B45] text-white font-bold px-4 py-2 rounded-xl cursor-pointer"
                  >
                    Submit Connection Request
                  </button>
                </div>
              </form>
            )}

            {/* 3 Required Actions */}
            <div className="pt-3 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-2.5">
              <Link
                href={`/innovations/${selectedItem.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-emerald-900/20 text-[#104C35] hover:bg-emerald-50 text-xs font-bold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Full Profile</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSave(selectedItem.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                    savedIds.includes(selectedItem.id)
                      ? 'bg-emerald-100 border-emerald-300 text-[#104C35]'
                      : 'bg-white border-emerald-900/20 text-[#18251E] hover:bg-emerald-50'
                  }`}
                >
                  {savedIds.includes(selectedItem.id) ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-[#176B45]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Save Innovation</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowContactForm(true)}
                  className="inline-flex items-center gap-1.5 bg-[#176B45] hover:bg-[#104C35] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Express Institutional Interest / Contact Innovator</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
