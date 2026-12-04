'use client';

import React, { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useInnovations } from '@/context/InnovationsContext';
import { LandingHomeContent } from '@/components/LandingHomeContent';
import { AudioInstructionButton } from '@/components/AudioInstructionButton';
import { Language, UserRole } from '@/types/innovategram';
import {
  Globe,
  Check,
  ArrowRight,
  ArrowLeft,
  Mic,
  Building2,
  Sparkles,
  UserCheck,
  Compass
} from 'lucide-react';

type EntryStep = 'landing' | 'language' | 'role';

interface EntryFlowProps {
  baseRoute: '/' | '/role';
}

function EntryFlowContent({ baseRoute }: EntryFlowProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { language, setLanguage, t } = useLanguage();
  const { setUserRole } = useInnovations();

  const stepParam = searchParams.get('step');
  const currentStep: EntryStep =
    stepParam === 'language' || stepParam === 'role' || stepParam === 'landing'
      ? stepParam
      : 'landing';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [currentStep]);

  const navigateStep = (step: EntryStep) => {
    if (step === 'landing') {
      router.push(baseRoute);
    } else {
      router.push(`${baseRoute}?step=${step}`);
    }
  };

  const handleSelectLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    if (role === 'innovator') {
      router.push('/dashboard');
    } else {
      router.push('/stakeholder');
    }
  };

  if (currentStep === 'landing') {
    return <LandingHomeContent onStartEntryFlow={() => navigateStep('language')} />;
  }

  const languageOptions: {
    code: Language;
    nativeName: string;
    englishName: string;
    greeting: string;
    helper: string;
  }[] = [
    {
      code: 'gu',
      nativeName: 'ગુજરાતી',
      englishName: 'Gujarati',
      greeting: 'નમસ્તે! ખોજમાં તમારું સ્વાગત છે.',
      helper: 'તમારી પોતાની ગુજરાતી ભાષામાં આગળ વધો'
    },
    {
      code: 'hi',
      nativeName: 'हिन्दी',
      englishName: 'Hindi',
      greeting: 'नमस्ते! खोज में आपका स्वागत है।',
      helper: 'अपनी सरल हिन्दी भाषा में आगे बढ़ें'
    },
    {
      code: 'en',
      nativeName: 'English',
      englishName: 'English',
      greeting: 'Welcome to KHOJ Platform.',
      helper: 'Continue in English across all portals'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-10rem)] bg-gradient-to-b from-[#EBF4EE] via-[#F8FAF7] to-[#F8FAF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => navigateStep('landing')}
            className="px-3 py-1 rounded-full bg-white border border-emerald-950/15 text-[#526058] hover:text-[#0D3826] cursor-pointer"
          >
            1. {language === 'gu' ? 'શરૂઆત' : language === 'hi' ? 'परिचय' : 'Landing'}
          </button>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
          <button
            type="button"
            onClick={() => navigateStep('language')}
            className={`px-3 py-1 rounded-full border cursor-pointer ${
              currentStep === 'language'
                ? 'bg-[#0D3826] text-white border-[#0D3826]'
                : 'bg-emerald-100 text-[#0D3826] border-emerald-300'
            }`}
          >
            2. {language === 'gu' ? 'ભાષા' : language === 'hi' ? 'भाषा' : 'Select Language'}
          </button>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
          <span
            className={`px-3 py-1 rounded-full border ${
              currentStep === 'role'
                ? 'bg-[#0D3826] text-white border-[#0D3826]'
                : 'bg-white text-[#526058] border-emerald-950/15'
            }`}
          >
            3. {language === 'gu' ? 'ભૂમિકા' : language === 'hi' ? 'भूमिका' : 'Select Role'}
          </span>
        </div>

        {/* STEP 2: SELECT LANGUAGE */}
        {currentStep === 'language' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-950/15 shadow-xl shadow-emerald-950/10 space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-[#0D3826] px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-300/80">
                <Globe className="w-3.5 h-3.5 text-[#176B45]" />
                <span>KHOJ (खोज) • STEP 2 OF 3</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0D3826] font-serif">
                  {language === 'gu'
                    ? 'તમારી ભાષા પસંદ કરો'
                    : language === 'hi'
                    ? 'अपनी भाषा चुनें'
                    : 'Select Your Language'}
                </h1>
                <AudioInstructionButton
                  text={
                    language === 'gu'
                      ? 'કૃપા કરીને ગુજરાતી, હિન્દી અથવા અંગ્રેજી ભાષા પસંદ કરો.'
                      : language === 'hi'
                      ? 'कृपया अपनी पसंदीदा भाषा चुनें: गुजराती, हिन्दी या अंग्रेज़ी।'
                      : 'Please choose your preferred language: Gujarati, Hindi, or English.'
                  }
                  size="sm"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#526058]">
                {language === 'gu'
                  ? 'તમારી પસંદ કરેલી ભાષા સમગ્ર વેબસાઇટમાં જળવાઈ રહેશે.'
                  : language === 'hi'
                  ? 'आपकी चुनी हुई भाषा पूरे पोर्टल में सुरक्षित रहेगी।'
                  : 'Your selected language will stay active across the entire platform.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {languageOptions.map(opt => {
                const isSelected = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => handleSelectLanguage(opt.code)}
                    className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'border-[#0D3826] bg-[#EBF4EE] shadow-md'
                        : 'border-emerald-950/15 bg-white hover:border-[#176B45]/50 hover:bg-emerald-50/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold uppercase text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                          {opt.code.toUpperCase()}
                        </span>
                        {isSelected && (
                          <span className="w-6 h-6 rounded-full bg-[#0D3826] text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <h2 className="text-2xl font-extrabold text-[#0D3826] font-serif">
                        {opt.nativeName}
                      </h2>
                      <p className="text-xs font-bold text-[#176B45]">{opt.englishName}</p>
                      <p className="text-xs text-[#18251E] font-medium pt-1">{opt.greeting}</p>
                    </div>
                    <p className="text-[11px] text-[#526058] pt-2 border-t border-emerald-950/10">
                      {opt.helper}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-emerald-950/10">
              <button
                type="button"
                onClick={() => navigateStep('landing')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-emerald-950/20 text-xs font-bold text-[#4A5550] hover:bg-emerald-50 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'gu' ? 'પાછા જાવ' : language === 'hi' ? 'पीछे जाएं' : 'Back to Landing'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateStep('role')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0D3826] hover:bg-[#176B45] text-white text-sm font-bold px-8 py-3.5 rounded-2xl shadow-md transition-all cursor-pointer"
              >
                <span>
                  {language === 'gu'
                    ? 'આગળ વધો: ભૂમિકા પસંદ કરો'
                    : language === 'hi'
                    ? 'आगे बढ़ें: भूमिका चुनें'
                    : 'Continue to Select Role'}
                </span>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SELECT ROLE (INNOVATOR / INCUBATOR) */}
        {currentStep === 'role' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-950/15 shadow-xl shadow-emerald-950/10 space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-[#0D3826] px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-300/80">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>KHOJ (खोज) • STEP 3 OF 3</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0D3826] font-serif">
                  {t('selectRoleHeading')}
                </h1>
                <AudioInstructionButton
                  text={`${t('selectRoleHeading')}. ${t('selectRoleSubtitle')}`}
                  size="sm"
                />
              </div>
              <p className="text-xs sm:text-sm text-[#526058]">
                {t('selectRoleSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* INNOVATOR CARD */}
              <button
                type="button"
                onClick={() => handleSelectRole('innovator')}
                className="p-6 rounded-2xl border-2 border-emerald-800/30 hover:border-[#0D3826] bg-[#EBF4EE]/70 hover:bg-[#EBF4EE] text-left transition-all group flex flex-col justify-between space-y-5 cursor-pointer shadow-xs"
              >
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#0D3826] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Mic className="w-7 h-7 text-amber-300" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#176B45] bg-white px-2 py-0.5 rounded border border-emerald-200">
                      {t('portalInnovator')}
                    </span>
                    <h2 className="text-xl font-bold text-[#0D3826] font-serif pt-1">
                      {t('innovatorRoleTitle')}
                    </h2>
                  </div>
                  <p className="text-xs text-[#18251E] font-medium leading-relaxed">
                    {t('innovatorRoleDesc')}
                  </p>
                  <ul className="text-[11px] text-[#526058] space-y-1 pt-1">
                    <li>• {t('ideaSubmissionNav')} & {t('myInnovationsBtn')}</li>
                    <li>• {t('announcementsHeading')}</li>
                    <li>• {t('searchProfilesNav')}</li>
                  </ul>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D3826] pt-3 border-t border-emerald-950/10">
                  <UserCheck className="w-4 h-4 text-[#176B45]" />
                  <span>
                    {language === 'gu'
                      ? 'આવિષ્કારક ડેશબોર્ડ ખોલો →'
                      : language === 'hi'
                      ? 'आविष्कारक डैशबोर्ड खोलें →'
                      : 'Enter Innovator Dashboard →'}
                  </span>
                </div>
              </button>

              {/* INCUBATOR CARD */}
              <button
                type="button"
                onClick={() => handleSelectRole('incubator')}
                className="p-6 rounded-2xl border-2 border-amber-600/30 hover:border-amber-600 bg-amber-50/70 hover:bg-amber-50 text-left transition-all group flex flex-col justify-between space-y-5 cursor-pointer shadow-xs"
              >
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-200">
                      {t('portalStakeholder')}
                    </span>
                    <h2 className="text-xl font-bold text-amber-950 font-serif pt-1">
                      {t('incubatorRoleTitle')}
                    </h2>
                  </div>
                  <p className="text-xs text-amber-950 font-medium leading-relaxed">
                    {t('incubatorRoleDesc')}
                  </p>
                  <ul className="text-[11px] text-[#526058] space-y-1 pt-1">
                    <li>• {t('discoverInnovationsBtn')} & {t('interactiveMapBtn')}</li>
                    <li>• {t('newRelevantInnovationsHeading')}</li>
                    <li>• {t('navReview')}, {t('navSaved')} & {t('navRequests')}</li>
                  </ul>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 pt-3 border-t border-amber-600/20">
                  <Compass className="w-4 h-4 text-amber-700" />
                  <span>
                    {language === 'gu'
                      ? 'ઇન્ક્યુબેટર ડેશબોર્ડ ખોલો →'
                      : language === 'hi'
                      ? 'इनक्यूबेटर डैशबोर्ड खोलें →'
                      : 'Enter Incubator Dashboard →'}
                  </span>
                </div>
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-emerald-950/10">
              <button
                type="button"
                onClick={() => navigateStep('language')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-950/20 text-xs font-bold text-[#4A5550] hover:bg-emerald-50 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'gu' ? 'ભાષા બદલો' : language === 'hi' ? 'भाषा बदलें' : 'Back to Language'}</span>
              </button>

              <span className="text-[11px] text-[#6B756E]">
                {language === 'gu'
                  ? 'પસંદ કરેલ ભાષા:'
                  : language === 'hi'
                  ? 'चयनित भाषा:'
                  : 'Selected language:'}{' '}
                <strong className="text-[#0D3826] uppercase">{language}</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export const EntryFlow: React.FC<EntryFlowProps> = ({ baseRoute }) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#104C35] border-t-amber-500 rounded-full animate-spin" />
        </div>
      }
    >
      <EntryFlowContent baseRoute={baseRoute} />
    </Suspense>
  );
};
