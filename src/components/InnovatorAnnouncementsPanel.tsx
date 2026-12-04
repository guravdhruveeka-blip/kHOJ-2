'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useInnovations } from '@/context/InnovationsContext';
import { demoOpportunities } from '@/data/mockAnnouncements';
import { AnnouncementOpportunity } from '@/types/innovategram';
import {
  Megaphone,
  Building2,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  X,
  ShieldCheck,
  Sparkles,
  Send,
  AlertCircle
} from 'lucide-react';

export const InnovatorAnnouncementsPanel: React.FC = () => {
  const { language, t, tSector } = useLanguage();
  const {
    currentProfile,
    profiles,
    getInnovationsByProfile,
    opportunityRequests,
    sendOpportunityRequest,
    hasSentOpportunityRequest
  } = useInnovations();

  const [selectedOpp, setSelectedOpp] = useState<AnnouncementOpportunity | null>(null);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  // Fallback innovator name/location if user has not logged into a profile yet
  const [guestName, setGuestName] = useState('');
  const [guestLocation, setGuestLocation] = useState('Gujarat');

  const userInnovations = useMemo(() => {
    if (!currentProfile) return [];
    return getInnovationsByProfile(currentProfile);
  }, [currentProfile, getInnovationsByProfile]);

  // Prioritize announcements based on innovator's sector, problem area, and location without hiding others
  const rankedOpportunities = useMemo(() => {
    const userSectors = new Set(userInnovations.map(i => i.sector));
    const userKeywords = userInnovations
      .flatMap(i => [
        ...i.keywords,
        ...i.problem.en.toLowerCase().split(/\s+/)
      ])
      .map(k => k.toLowerCase());
    const userState = currentProfile?.state?.toLowerCase() || '';

    const scoreOpp = (opp: AnnouncementOpportunity) => {
      let score = 0;
      if (userSectors.has(opp.sector)) score += 5;
      if (userState && opp.location.toLowerCase().includes(userState)) score += 3;
      const kwMatches = opp.keywords.filter(kw =>
        userKeywords.some(uk => uk.includes(kw) || kw.includes(uk))
      ).length;
      score += Math.min(kwMatches, 4);
      return score;
    };

    return [...demoOpportunities]
      .map(opp => ({ opp, relevanceScore: scoreOpp(opp) }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  }, [userInnovations, currentProfile]);

  const getStatusForOpp = (oppId: string): 'Available' | 'Request Sent' | 'Interest Shared' => {
    const existing = opportunityRequests.find(
      r =>
        r.opportunityId === oppId &&
        (!currentProfile || !r.innovatorProfileId || r.innovatorProfileId === currentProfile.id)
    );
    if (!existing) return 'Available';
    return existing.status;
  };

  const handleOpenDetails = (opp: AnnouncementOpportunity) => {
    setSelectedOpp(opp);
    setShowConsentModal(false);
    setRequestSuccess(false);
  };

  const handleExpressInterestClick = () => {
    if (!selectedOpp) return;
    if (hasSentOpportunityRequest(selectedOpp.id)) return;
    setShowConsentModal(true);
  };

  const handleConfirmYes = () => {
    if (!selectedOpp) return;
    const activeProfile = currentProfile || profiles[0];
    const innovatorName = currentProfile
      ? currentProfile.fullName
      : guestName.trim() || activeProfile?.fullName || 'Rural Innovator';
    const innovatorLocation = currentProfile
      ? `${currentProfile.villageOrTown}, ${currentProfile.district}, ${currentProfile.state}`
      : guestLocation.trim() || 'Gujarat, India';

    const recorded = sendOpportunityRequest({
      opportunityId: selectedOpp.id,
      opportunityTitle: selectedOpp.title.en,
      institution: selectedOpp.institution,
      innovatorProfileId: currentProfile?.id,
      innovatorName,
      innovatorLocation,
      innovatorPhoneMasked: currentProfile?.phoneMasked || '+91 98250 ••••• (Shared with consent)',
      linkedInnovationIds: userInnovations.map(i => i.id),
      consentToShareContact: true
    });

    if (recorded) {
      setShowConsentModal(false);
      setRequestSuccess(true);
    }
  };

  const handleDeclineNo = () => {
    setShowConsentModal(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-emerald-900/15 shadow-sm overflow-hidden">
      {/* Panel Header */}
      <div className="p-5 border-b border-emerald-900/10 bg-[#EAF5ED]/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#104C35] text-white flex items-center justify-center shrink-0">
            <Megaphone className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#104C35] font-serif leading-tight">
              {t('announcementsHeading')}
            </h2>
            <p className="text-[11px] text-[#6B756E]">
              {language === 'gu'
                ? 'સંસ્થાઓ અને ઇન્ક્યુબેટર્સની તકો'
                : language === 'hi'
                ? 'संस्थानों और इनक्यूबेटरों के अवसर'
                : 'Opportunities from incubators & institutions'}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
          Demo
        </span>
      </div>

      {/* Vertically Stacked Announcement Cards (Matching Reference Panel Concept) */}
      <div className="p-4 space-y-3 max-h-[620px] overflow-y-auto">
        {rankedOpportunities.map(({ opp, relevanceScore }) => {
          const status = getStatusForOpp(opp.id);
          const isSent = status !== 'Available';

          return (
            <div
              key={opp.id}
              className="p-4 rounded-2xl bg-[#F8FAF7] border border-emerald-900/10 border-l-4 border-l-[#176B45] hover:bg-emerald-50/60 transition-all space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold bg-emerald-100 text-[#104C35] px-2 py-0.5 rounded">
                    {opp.sector === 'Agriculture' || opp.sector === 'Healthcare'
                      ? tSector(opp.sector)
                      : opp.sectorLabel}
                  </span>
                  {relevanceScore > 0 && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded inline-flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>Relevant</span>
                    </span>
                  )}
                  <span className="text-[10px] text-gray-500 bg-white border border-gray-200 px-1.5 py-0.5 rounded">
                    Sample
                  </span>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    isSent
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-white text-[#104C35] border border-emerald-200'
                  }`}
                >
                  {status}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#18251E] leading-snug">
                  {opp.title[language] || opp.title.en}
                </h3>
                <p className="text-[11px] font-semibold text-[#176B45] flex items-center gap-1 mt-0.5">
                  <Building2 className="w-3 h-3 shrink-0" />
                  <span>{opp.institution}</span>
                </p>
              </div>

              <p className="text-xs text-[#526058] leading-relaxed line-clamp-2">
                {opp.shortDescription[language] || opp.shortDescription.en}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B756E] pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#176B45]" />
                    <span>{opp.location}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-700" />
                    <span>Deadline: {opp.deadline}</span>
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#6B756E]">Posted: {opp.postedDate}</span>
                <button
                  type="button"
                  onClick={() => handleOpenDetails(opp)}
                  className="inline-flex items-center gap-1 text-xs font-bold bg-[#104C35] hover:bg-[#176B45] text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <span>{isSent ? 'Request Sent' : t('viewDetails')}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}

        <div className="p-2.5 bg-amber-50/80 border border-amber-200 rounded-xl text-[10px] text-amber-900 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
          <span>
            Fictional demonstration announcements shown for preview. Contact details are never shared without your explicit YES consent.
          </span>
        </div>
      </div>

      {/* MODAL 1: ANNOUNCEMENT DETAILS */}
      {selectedOpp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 space-y-5 shadow-2xl border border-emerald-900/20 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-emerald-900/10 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                    Demonstration Opportunity
                  </span>
                  <span className="text-[11px] font-bold bg-emerald-100 text-[#104C35] px-2 py-0.5 rounded">
                    {selectedOpp.sectorLabel}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#104C35] font-serif">
                  {selectedOpp.title[language] || selectedOpp.title.en}
                </h3>
                <p className="text-xs font-semibold text-[#176B45] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{selectedOpp.institution}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedOpp(null);
                  setShowConsentModal(false);
                }}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-xl hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {requestSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl space-y-1.5 text-emerald-950">
                <div className="flex items-center gap-2 font-bold text-sm text-[#104C35]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Request Sent Successfully!</span>
                </div>
                <p className="text-xs text-[#18251E] leading-relaxed">
                  Your interest has been shared with the institution. They can now review your innovation profile and contact you regarding this opportunity.
                </p>
              </div>
            )}

            <div className="space-y-4 text-xs text-[#18251E]">
              <div className="grid grid-cols-2 gap-3 bg-[#F8FAF7] p-3.5 rounded-2xl border border-emerald-900/10">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#6B756E] block">Location</span>
                  <span className="font-semibold">{selectedOpp.location}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#6B756E] block">Deadline</span>
                  <span className="font-semibold text-amber-800">{selectedOpp.deadline}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#6B756E] block">Posted Date</span>
                  <span className="font-semibold">{selectedOpp.postedDate}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#6B756E] block">Status</span>
                  <span className="font-bold text-[#104C35]">{getStatusForOpp(selectedOpp.id)}</span>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6B756E]">
                  Opportunity Description
                </h4>
                <p className="leading-relaxed">
                  {selectedOpp.fullDescription[language] || selectedOpp.fullDescription.en}
                </p>
              </div>

              <div className="space-y-1 p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200/70">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#104C35]">
                  Support & Opportunity Offered
                </h4>
                <p className="leading-relaxed">
                  {selectedOpp.supportOffered[language] || selectedOpp.supportOffered.en}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6B756E]">
                  Eligibility Requirements
                </h4>
                <p className="leading-relaxed text-[#526058]">
                  {selectedOpp.eligibility[language] || selectedOpp.eligibility.en}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedOpp(null);
                  setShowConsentModal(false);
                }}
                className="px-4 py-2.5 border border-emerald-900/20 text-[#6B756E] text-xs font-bold rounded-xl hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>

              {hasSentOpportunityRequest(selectedOpp.id) ? (
                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-[#104C35] border border-emerald-300 text-xs font-bold px-5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Request Sent</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleExpressInterestClick}
                  className="inline-flex items-center gap-2 bg-[#104C35] hover:bg-[#176B45] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-amber-300" />
                  <span>Express Interest / Send Request</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: EXPLICIT CONTACT-SHARING CONSENT POPUP */}
      {selectedOpp && showConsentModal && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl border-2 border-[#104C35]/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#104C35] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#176B45]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  Contact Sharing Consent
                </span>
                <h4 className="text-base font-bold text-[#104C35] font-serif">
                  {selectedOpp.institution}
                </h4>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#18251E] font-medium leading-relaxed bg-[#F8FAF7] p-4 rounded-2xl border border-emerald-900/10">
              Would you like to share your contact details and innovation profile with this institution so they can contact you regarding this opportunity?
            </p>

            {!currentProfile && (
              <div className="space-y-2 p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs">
                <p className="font-bold text-[#104C35]">Confirm Innovator Details to Share:</p>
                <input
                  type="text"
                  placeholder="Your Name (optional — defaults to demo innovator)"
                  value={guestName}
                  onChange={e => setGuestName(e.target.value)}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Village / District / State"
                  value={guestLocation}
                  onChange={e => setGuestLocation(e.target.value)}
                  className="w-full bg-white border border-emerald-900/15 rounded-xl px-3 py-2 text-xs"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDeclineNo}
                className="flex-1 px-4 py-3 rounded-xl border border-emerald-900/20 text-[#18251E] hover:bg-gray-100 text-xs font-bold cursor-pointer"
              >
                NO — Don&apos;t Share
              </button>
              <button
                type="button"
                onClick={handleConfirmYes}
                className="flex-1 px-4 py-3 rounded-xl bg-[#104C35] hover:bg-[#176B45] text-white text-xs font-bold shadow-sm cursor-pointer"
              >
                YES — Share Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
