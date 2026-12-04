'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useInnovations } from '@/context/InnovationsContext';
import { Sector, InnovatorProfile, Innovation } from '@/types/innovategram';
import {
  Search,
  MapPin,
  Users,
  ShieldCheck,
  ArrowRight,
  X,
  CheckCircle2,
  Sparkles,
  Globe
} from 'lucide-react';

interface CombinedProfileEntry {
  id: string;
  fullName: string;
  state: string;
  district: string;
  villageOrTown: string;
  phoneVerified: boolean;
  profileVisibility: 'public' | 'private';
  socialLinks?: InnovatorProfile['socialLinks'];
  linkedInnovations: Innovation[];
}

export default function SearchInnovatorProfilesPage() {
  const { language, t, tSector, tStage } = useLanguage();
  const { profiles, innovations } = useInnovations();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [problemKeyword, setProblemKeyword] = useState('');

  const availableSectors: Sector[] = [
    'Agriculture',
    'Water and Sanitation',
    'Renewable Energy',
    'Healthcare',
    'Education',
    'Manufacturing',
    'Environment',
    'Waste Management',
    'Transportation',
    'Rural Livelihoods',
    'Construction',
    'Assistive Technology'
  ];

  // Combine registered public InnovatorProfiles and public sample innovators without exposing private contacts/notes
  const publicEntries: CombinedProfileEntry[] = useMemo(() => {
    const entries: CombinedProfileEntry[] = [];
    const coveredInnovationIds = new Set<string>();
    const coveredNames = new Set<string>();

    profiles.forEach(profile => {
      if (profile.profileVisibility !== 'public') return;

      const linked = innovations.filter(
        inv =>
          inv.profileId === profile.id ||
          profile.innovationIds.includes(inv.id) ||
          (inv.innovatorName &&
            inv.innovatorName.toLowerCase().trim() === profile.fullName.toLowerCase().trim())
      );

      linked.forEach(l => coveredInnovationIds.add(l.id));
      coveredNames.add(profile.fullName.toLowerCase().trim());

      entries.push({
        id: profile.id,
        fullName: profile.fullName,
        state: profile.state,
        district: profile.district,
        villageOrTown: profile.villageOrTown,
        phoneVerified: profile.phoneVerified,
        profileVisibility: profile.profileVisibility,
        socialLinks: profile.socialLinks,
        linkedInnovations: linked
      });
    });

    // Include remaining public grassroots innovators from cataloged innovations
    innovations.forEach(inv => {
      const name = inv.innovatorName?.trim();
      if (!name || coveredInnovationIds.has(inv.id) || coveredNames.has(name.toLowerCase())) {
        return;
      }
      coveredNames.add(name.toLowerCase());
      const allForName = innovations.filter(
        other => other.innovatorName?.trim().toLowerCase() === name.toLowerCase()
      );
      allForName.forEach(o => coveredInnovationIds.add(o.id));

      entries.push({
        id: `KHJ-PUB-${inv.id.slice(-4)}`,
        fullName: name,
        state: inv.location.state,
        district: inv.location.district,
        villageOrTown: inv.location.villageOrTown,
        phoneVerified: true,
        profileVisibility: 'public',
        linkedInnovations: allForName
      });
    });

    return entries;
  }, [profiles, innovations]);

  const availableStates = useMemo(() => {
    return Array.from(new Set(publicEntries.map(e => e.state))).sort();
  }, [publicEntries]);

  const filteredProfiles = useMemo(() => {
    return publicEntries.filter(entry => {
      if (selectedState !== 'all' && entry.state !== selectedState) {
        return false;
      }

      if (selectedSector !== 'all') {
        const hasSector = entry.linkedInnovations.some(i => i.sector === selectedSector);
        if (!hasSector) return false;
      }

      if (problemKeyword.trim()) {
        const pk = problemKeyword.toLowerCase().trim();
        const matchesProb = entry.linkedInnovations.some(i =>
          `${i.problem.en} ${i.problem.hi} ${i.problem.gu}`.toLowerCase().includes(pk)
        );
        if (!matchesProb) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesBasic = `${entry.fullName} ${entry.villageOrTown} ${entry.district} ${entry.state} ${entry.id}`
          .toLowerCase()
          .includes(q);
        const matchesInnovation = entry.linkedInnovations.some(i =>
          `${i.title.en} ${i.title.hi} ${i.title.gu} ${i.problem.en} ${i.keywords.join(' ')} ${i.sector}`
            .toLowerCase()
            .includes(q)
        );
        if (!matchesBasic && !matchesInnovation) return false;
      }

      return true;
    });
  }, [publicEntries, searchQuery, selectedSector, selectedState, problemKeyword]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedSector !== 'all' ||
    selectedState !== 'all' ||
    Boolean(problemKeyword);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSector('all');
    setSelectedState('all');
    setProblemKeyword('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#104C35] bg-emerald-100 px-2.5 py-0.5 rounded-full mb-2">
            <Users className="w-3.5 h-3.5 text-[#176B45]" />
            <span>KHOJ • {t('searchProfilesNav')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#104C35] font-serif">
            {t('searchProfilesNav')}
          </h1>
          <p className="text-xs text-[#6B756E] mt-1">
            {language === 'gu'
              ? 'સાર્વજનિક ગ્રામીણ આવિષ્કારકો અને તેમના આવિષ્કારો શોધો. અંગત સંપર્ક વિગતો સુરક્ષિત રહે છે.'
              : language === 'hi'
              ? 'सार्वजनिक ग्रामीण आविष्कारकों और उनके नवाचारों को खोजें। निजी संपर्क विवरण सुरक्षित रहते हैं।'
              : 'Discover public grassroots innovators and their innovations across sectors and regions.'}
          </p>
        </div>

        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center gap-2 text-xs text-[#104C35] max-w-sm">
          <ShieldCheck className="w-4 h-4 text-[#176B45] shrink-0" />
          <span>
            {language === 'gu'
              ? 'વ્યક્તિગત ફોન નંબર અને આંતરિક મૂલ્યાંકન નોંધો ગુપ્ત રાખવામાં આવે છે.'
              : language === 'hi'
              ? 'निजी फोन नंबर और आंतरिक मूल्यांकन नोट्स गोपनीय रखे जाते हैं।'
              : 'Private phone numbers and internal evaluation notes are protected.'}
          </span>
        </div>
      </div>

      {/* Search & Multi-Criteria Filters Bar (Reusing Discover Styling) */}
      <div className="bg-white p-5 rounded-2xl border border-emerald-900/10 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#6B756E]" />
          <input
            type="text"
            placeholder={
              language === 'gu'
                ? 'નામ, ગામ, જિલ્લો, આવિષ્કાર અથવા ક્ષેત્ર દ્વારા શોધો...'
                : language === 'hi'
                ? 'नाम, गांव, जिला, नवाचार या क्षेत्र से खोजें...'
                : 'Search innovator name, village, district, innovation title, or keyword...'
            }
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-[#F8FAF7] border border-emerald-900/15 rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-[#176B45]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase text-[#6B756E] mb-1">Sector</label>
            <select
              value={selectedSector}
              onChange={e => setSelectedSector(e.target.value)}
              className="w-full bg-[#F8FAF7] border border-emerald-900/15 rounded-lg p-2 text-xs font-medium"
            >
              <option value="all">All Sectors</option>
              {availableSectors.map(sec => (
                <option key={sec} value={sec}>
                  {tSector(sec)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-[#6B756E] mb-1">State / Location</label>
            <select
              value={selectedState}
              onChange={e => setSelectedState(e.target.value)}
              className="w-full bg-[#F8FAF7] border border-emerald-900/15 rounded-lg p-2 text-xs font-medium"
            >
              <option value="all">All States</option>
              {availableStates.map(st => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-[#6B756E] mb-1">Problem Area</label>
            <input
              type="text"
              placeholder="e.g. irrigation, water, health..."
              value={problemKeyword}
              onChange={e => setProblemKeyword(e.target.value)}
              className="w-full bg-[#F8FAF7] border border-emerald-900/15 rounded-lg p-2 text-xs font-medium"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-emerald-900/10 text-xs text-[#6B756E]">
          <span>
            Showing <strong>{filteredProfiles.length}</strong> public innovator profile(s)
          </span>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs font-bold text-red-600 hover:text-red-700 cursor-pointer flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t('clearFilters')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map(entry => (
          <div
            key={entry.id}
            className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF4EE] text-[#104C35] border border-emerald-200 flex items-center justify-center font-extrabold text-lg font-serif shrink-0">
                    {entry.fullName.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#104C35] font-serif">{entry.fullName}</h2>
                    <div className="flex items-center gap-1 text-xs text-[#6B756E]">
                      <MapPin className="w-3.5 h-3.5 text-[#176B45] shrink-0" />
                      <span>
                        {entry.villageOrTown}, {entry.district}, {entry.state}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold bg-emerald-50 text-[#104C35] px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                  {entry.id}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 font-semibold px-2 py-0.5 rounded-md">
                  <Globe className="w-3 h-3" />
                  <span>{t('profilePublic')}</span>
                </span>
                {entry.phoneVerified && (
                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 font-semibold px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3 h-3 text-amber-700" />
                    <span>Verified Profile</span>
                  </span>
                )}
              </div>

              {/* Public Innovations List */}
              <div className="space-y-2 pt-2 border-t border-emerald-900/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B756E]">
                  Public Innovations ({entry.linkedInnovations.length})
                </p>
                {entry.linkedInnovations.length === 0 ? (
                  <p className="text-xs text-[#6B756E] italic">No public innovations linked yet.</p>
                ) : (
                  <div className="space-y-2">
                    {entry.linkedInnovations.slice(0, 2).map(inv => (
                      <Link
                        key={inv.id}
                        href={`/innovations/${inv.id}`}
                        className="block p-3 rounded-2xl bg-[#F8FAF7] hover:bg-emerald-50/70 border border-emerald-900/10 transition-colors group"
                      >
                        <div className="flex items-center justify-between text-[10px] mb-1">
                          <span className="font-semibold text-[#176B45]">{tSector(inv.sector)}</span>
                          <span className="bg-white px-1.5 py-0.5 rounded border border-emerald-200 text-[#104C35] font-medium">
                            {tStage(inv.stage)}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-[#18251E] group-hover:text-[#104C35] line-clamp-1">
                          {inv.title[language] || inv.title.en}
                        </p>
                        <p className="text-[11px] text-[#6B756E] line-clamp-1 mt-0.5">
                          {inv.problem[language] || inv.problem.en}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between text-[11px] text-[#6B756E]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#176B45]" />
                <span>Contact Protected</span>
              </span>
              {entry.linkedInnovations[0] && (
                <Link
                  href={`/innovations/${entry.linkedInnovations[0].id}`}
                  className="font-bold text-[#176B45] hover:text-[#104C35] flex items-center gap-1"
                >
                  <span>{t('viewDetails')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProfiles.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-emerald-900/10">
          <Sparkles className="w-8 h-8 text-emerald-700 mx-auto" />
          <p className="text-base font-bold text-[#104C35]">No innovator profiles match your filters</p>
          <p className="text-xs text-[#6B756E]">Try clearing filters or searching with another keyword.</p>
          <button
            onClick={resetFilters}
            className="inline-block bg-[#176B45] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
          >
            {t('clearFilters')}
          </button>
        </div>
      )}
    </div>
  );
}
