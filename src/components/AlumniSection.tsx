import React, { useState, useMemo } from 'react';
import { Search, UserPlus, Globe, RotateCcw, ArrowUpRight } from 'lucide-react';
import { AlumniMember } from '../data/schoolData';

interface AlumniSectionProps {
  alumniList: AlumniMember[];
  onNavigate: (path: string) => void;
}

const PROFESSION_FILTERS: Array<'সকল পেশা' | AlumniMember['professionCategory']> = [
  'সকল পেশা',
  'ডাক্তার',
  'প্রকৌশলী',
  'শিক্ষক',
  'ব্যাংকার',
  'সরকারি কর্মকর্তা',
  'উদ্যোক্তা',
  'প্রবাসী পেশাজীবী',
];

export const AlumniSection: React.FC<AlumniSectionProps> = ({
  alumniList,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState<string>('সকল পেশা');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [onlyExpatriate, setOnlyExpatriate] = useState(false);

  const availableBatches = useMemo(() => {
    const set = new Set(alumniList.map((a) => a.sscBatch));
    return Array.from(set).sort();
  }, [alumniList]);

  const filteredAlumni = useMemo(() => {
    return alumniList.filter((item) => {
      const matchesSearch =
        !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sscBatch.includes(searchQuery.trim()) ||
        item.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.country.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesProfession =
        selectedProfession === 'সকল পেশা' ||
        item.professionCategory === selectedProfession;

      const matchesBatch =
        selectedBatch === 'all' || item.sscBatch === selectedBatch;

      const matchesExpatriate = !onlyExpatriate || item.isExpatriate;

      return (
        matchesSearch &&
        matchesProfession &&
        matchesBatch &&
        matchesExpatriate
      );
    });
  }, [alumniList, searchQuery, selectedProfession, selectedBatch, onlyExpatriate]);

  const expatriateCount = useMemo(
    () => alumniList.filter((a) => a.isExpatriate).length,
    [alumniList]
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedProfession('সকল পেশা');
    setSelectedBatch('all');
    setOnlyExpatriate(false);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
              প্রাক্তন শিক্ষার্থী ডিরেক্টরি (Alumni Directory · ১৯৯২ – ২০২৬)
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
              বারুয়াখালী উচ্চ বিদ্যালয়ের প্রাক্তন শিক্ষার্থী নেটওয়ার্ক
            </h1>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5 leading-relaxed">
              ব্যাচ, পেশা বা দেশের ভিত্তিতে প্রাক্তন শিক্ষার্থীদের খুঁজুন। যেকোনো সদস্যের কার্ডে ক্লিক করে তাঁর ডেডিকেটেড বিস্তারিত প্রোফাইল পেজ দেখুন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/alumni/register')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              নতুন প্রাক্তন শিক্ষার্থী নিবন্ধন
            </button>
          </div>
        </div>

        {/* Clean Minimal Filter Bar */}
        <div className="mt-8 p-4 sm:p-5 bg-white border border-stone-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="নাম, এসএসসি ব্যাচ (১৯৯৬, ২০০২...), কর্মস্থল বা দেশের নাম লিখে খুঁজুন..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                aria-label="এসএসসি ব্যাচ নির্বাচন করুন"
                className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
              >
                <option value="all">সকল এসএসসি ব্যাচ</option>
                {availableBatches.map((batch) => (
                  <option key={batch} value={batch}>
                    এসএসসি ব্যাচ {batch}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyExpatriate((prev) => !prev)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  onlyExpatriate
                    ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                    : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                প্রবাসী ব্যাচ ({expatriateCount})
              </button>
              {(searchQuery ||
                selectedProfession !== 'সকল পেশা' ||
                selectedBatch !== 'all' ||
                onlyExpatriate) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-300 text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  রিসেট
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {PROFESSION_FILTERS.map((prof) => (
              <button
                key={prof}
                type="button"
                onClick={() => setSelectedProfession(prof)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  selectedProfession === prof
                    ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                    : 'bg-[#FBF9F5] text-stone-600 border-stone-200 hover:text-stone-900'
                }`}
              >
                {prof}
              </button>
            ))}
          </div>
        </div>

        {/* Minimal Alumni Cards Grid with Dedicated Detail Page Links */}
        {filteredAlumni.length === 0 ? (
          <div className="mt-6 p-12 text-center border border-stone-200 bg-white">
            <p className="text-base font-medium text-stone-800">
              আপনার অনুসন্ধানকৃত শর্তে কোনো প্রাক্তন শিক্ষার্থীর তথ্য পাওয়া যায়নি।
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              সকল প্রাক্তন শিক্ষার্থী দেখুন
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAlumni.map((alumni) => (
              <article
                key={alumni.id}
                onClick={() => onNavigate(`/alumni/${alumni.id}`)}
                className="p-6 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 font-mono-tabular pb-2.5 border-b border-stone-100">
                    <span>
                      এসএসসি ব্যাচ {alumni.sscBatch} · {alumni.group}
                    </span>
                    <span className="text-[#065F46] font-medium">
                      {alumni.professionCategory}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-3">
                    {alumni.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#0F2D3C] mt-1">
                    {alumni.designation}
                  </p>
                  <p className="text-xs text-stone-600 mt-0.5">
                    {alumni.organization}
                  </p>

                  <p className="text-xs text-stone-500 mt-3">
                    অবস্থান: {alumni.location}, {alumni.country}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                  <span>পূর্ণাঙ্গ প্রোফাইল ও বিস্তারিত দেখুন</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
