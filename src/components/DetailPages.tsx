import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  Download,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import {
  CommitteeMember,
  AlumniMember,
  HeadmasterRecord,
  TeacherProfile,
  NoticeItem,
  DonorRecord,
  SCHOOL_IDENTITY,
  CAMPUS_IMAGES,
} from '../data/schoolData';

/* ============================================================================
   1. DEDICATED MANAGING COMMITTEE MEMBER PROFILE PAGE (/committee/:id)
============================================================================ */
interface CommitteeDetailProps {
  member: CommitteeMember;
  allMembers: CommitteeMember[];
  onNavigate: (path: string) => void;
}

export const CommitteeMemberDetailPage: React.FC<CommitteeDetailProps> = ({
  member,
  allMembers,
  onNavigate,
}) => {
  const otherMembers = allMembers.filter((m) => m.id !== member.id);

  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Button */}
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/committee')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            ম্যানেজিং কমিটির তালিকায় ফিরে যান
          </button>
          <div className="text-xs text-stone-500 font-mono-tabular">
            ম্যানেজিং কমিটি · {member.category}
          </div>
        </div>

        {/* Main Profile Card */}
        <div className="mt-8 bg-white border border-stone-200 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <div className="text-xs font-mono-tabular text-[#065F46] font-medium">
                {member.category} · মেয়াদকাল: {member.tenure}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C] mt-1">
                {member.name}
              </h1>
              <p className="text-sm font-medium text-stone-700 mt-1">
                {member.designation}
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                {member.qualificationOrProfession}
              </p>
            </div>

            {member.id === 'mc-2' && (
              <div className="w-20 h-24 shrink-0 border border-stone-300 bg-stone-100 overflow-hidden">
                <img
                  src={CAMPUS_IMAGES.headmastersArchivalPlaque}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: '25% 74%',
                    transform: 'scale(2.2)',
                    transformOrigin: '25% 78%',
                  }}
                />
              </div>
            )}
          </div>

          {/* Quote / Vision */}
          <div className="my-6 py-4 border-y border-stone-200/80 bg-[#FBF9F5] px-5">
            <p className="text-sm sm:text-base italic text-stone-800 leading-relaxed">
              {member.visionQuote}
            </p>
          </div>

          {/* Biography & Background */}
          <div className="space-y-6 text-sm text-stone-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2">
                পরিচিতি ও ভূমিকা
              </h2>
              <p>{member.bio}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2">
                শিক্ষাগত ও সামাজিক পটভূমি
              </h2>
              <p>{member.educationAndBackground}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2.5">
                ম্যানেজিং কমিটিতে সুনির্দিষ্ট দায়িত্ব ও কর্মপরিধি
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-stone-700">
                {member.detailedResponsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Official Contact Table */}
          <div className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-stone-400 block">দাপ্তরিক অবস্থান:</span>
              <span className="font-medium text-stone-900 mt-0.5 block">
                {member.officeLocation}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">যোগাযোগ নম্বর:</span>
              <span className="font-mono-tabular font-medium text-stone-900 mt-0.5 block">
                {member.phone}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">অফিশিয়াল ইমেইল:</span>
              <span className="font-mono-tabular text-stone-800 mt-0.5 block">
                {member.email}
              </span>
            </div>
          </div>
        </div>

        {/* Other Committee Members Quick Navigation */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-[#0F2D3C] mb-4">
            ম্যানেজিং কমিটির অন্যান্য সদস্যবৃন্দ
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherMembers.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigate(`/committee/${other.id}`)}
                className="p-4 bg-white border border-stone-200 hover:border-stone-400 transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs text-[#065F46]">{other.category}</div>
                  <div className="text-sm font-bold text-stone-900 mt-0.5">
                    {other.name}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">
                    {other.designation}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. DEDICATED ALUMNI MEMBER PROFILE PAGE (/alumni/:id)
============================================================================ */
interface AlumniDetailProps {
  alumni: AlumniMember;
  allAlumni: AlumniMember[];
  onNavigate: (path: string) => void;
}

export const AlumniMemberDetailPage: React.FC<AlumniDetailProps> = ({
  alumni,
  allAlumni,
  onNavigate,
}) => {
  const otherAlumni = allAlumni.filter((a) => a.id !== alumni.id).slice(0, 4);

  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/alumni')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            প্রাক্তন শিক্ষার্থী ডিরেক্টরিতে ফিরে যান
          </button>
          <div className="text-xs text-stone-500 font-mono-tabular">
            এসএসসি ব্যাচ {alumni.sscBatch} · {alumni.professionCategory}
          </div>
        </div>

        {/* Dedicated Profile Box */}
        <div className="mt-8 bg-white border border-stone-200 p-6 sm:p-10">
          <div className="pb-6 border-b border-stone-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="text-xs font-mono-tabular text-[#065F46] font-medium">
                এসএসসি ব্যাচ {alumni.sscBatch} · {alumni.group} ·{' '}
                {alumni.isExpatriate ? 'প্রবাসী অ্যালামনাই (NRB)' : 'দেশীয় অ্যালামনাই'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C] mt-1">
                {alumni.name}
              </h1>
              <p className="text-base font-semibold text-stone-800 mt-1">
                {alumni.designation}
              </p>
              <p className="text-sm text-stone-600 mt-0.5">
                {alumni.organization}
              </p>
            </div>

            <div className="text-left sm:text-right text-xs text-stone-500 font-mono-tabular">
              <div>বর্তমান অবস্থান:</div>
              <div className="text-sm font-bold text-stone-900 mt-0.5">
                {alumni.location}, {alumni.country}
              </div>
            </div>
          </div>

          {/* Detailed Sections */}
          <div className="mt-6 space-y-6 text-sm text-stone-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-1.5">
                পেশাগত অর্জন ও বিদ্যালয়ে অবদান
              </h2>
              <p>{alumni.achievementNote}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-1.5">
                উচ্চশিক্ষা ও একাডেমিক যোগ্যতা
              </h2>
              <p>{alumni.higherEducation}</p>
            </div>

            <div className="p-5 bg-[#FBF9F5] border border-stone-200">
              <h2 className="text-sm font-bold text-[#0F2D3C] mb-1.5">
                বারুয়াখালী উচ্চ বিদ্যালয়ের স্মৃতিচারণ
              </h2>
              <p className="italic text-stone-700">“{alumni.schoolMemories}”</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-1.5">
                স্বেচ্ছাসেবী ও মেন্টরশিপ খাত
              </h2>
              <p className="font-medium text-[#065F46]">{alumni.volunteerInterest}</p>
            </div>
          </div>

          {/* Contact Metadata Grid */}
          <div className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-stone-400 block">এসএসসি ব্যাচ ও বিভাগ:</span>
              <span className="font-medium text-stone-900 mt-0.5 block">
                ব্যাচ {alumni.sscBatch} · {alumni.group}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">যোগাযোগ / হোয়াটসঅ্যাপ:</span>
              <span className="font-mono-tabular font-medium text-stone-900 mt-0.5 block">
                {alumni.phone}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">ইমেইল ঠিকানা:</span>
              <span className="font-mono-tabular text-stone-800 mt-0.5 block">
                {alumni.email}
              </span>
            </div>
          </div>
        </div>

        {/* Other Alumni Profiles */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-[#0F2D3C]">
              অন্যান্য প্রাক্তন শিক্ষার্থীদের প্রোফাইল
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('/alumni')}
              className="text-xs font-medium text-[#065F46] hover:underline"
            >
              সকল প্রাক্তন শিক্ষার্থী দেখুন →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherAlumni.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigate(`/alumni/${other.id}`)}
                className="p-4 bg-white border border-stone-200 hover:border-stone-400 transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs text-stone-500 font-mono-tabular">
                    এসএসসি ব্যাচ {other.sscBatch} · {other.professionCategory}
                  </div>
                  <div className="text-sm font-bold text-stone-900 mt-0.5">
                    {other.name}
                  </div>
                  <div className="text-xs text-stone-600 mt-0.5">
                    {other.designation} · {other.country}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. DEDICATED ALUMNI REGISTRATION PAGE (/alumni/register)
============================================================================ */
interface AlumniRegisterPageProps {
  onRegister: (member: AlumniMember) => void;
  onNavigate: (path: string) => void;
}

export const AlumniRegistrationPage: React.FC<AlumniRegisterPageProps> = ({
  onRegister,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [sscBatch, setSscBatch] = useState('২০১০');
  const [group, setGroup] = useState<AlumniMember['group']>('বিজ্ঞান বিভাগ');
  const [professionCategory, setProfessionCategory] =
    useState<AlumniMember['professionCategory']>('প্রকৌশলী');
  const [designation, setDesignation] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('');
  const [country, setCountry] = useState('বাংলাদেশ');
  const [isExpatriate, setIsExpatriate] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [higherEducation, setHigherEducation] = useState('');
  const [schoolMemories, setSchoolMemories] = useState('');
  const [volunteerInterest, setVolunteerInterest] = useState(
    'মেধাবৃত্তি ও ক্যারিয়ার গাইডলাইন কর্মশালা'
  );
  const [achievementNote, setAchievementNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !designation.trim()) return;

    const newId = `al-${Date.now()}`;
    const newMember: AlumniMember = {
      id: newId,
      name: name.trim(),
      sscBatch: sscBatch.trim(),
      group,
      professionCategory,
      designation: designation.trim(),
      organization: organization.trim() || 'স্বতন্ত্র পেশাজীবী',
      location: location.trim() || 'ঢাকা',
      country: country.trim() || 'বাংলাদেশ',
      isExpatriate,
      phone: phone.trim() || '+880 1XXX-XXXXXX',
      email: email.trim() || 'alumni@baruakhalihighschool.edu.bd',
      higherEducation:
        higherEducation.trim() || 'স্নাতক ও স্নাতকোত্তর সম্পন্ন',
      schoolMemories:
        schoolMemories.trim() ||
        'বারুয়াখালী উচ্চ বিদ্যালয়ের শিক্ষকদের আদর্শ ও সহপাঠীদের স্মৃতি আমার জীবনের অন্যতম অনুপ্রেরণা।',
      volunteerInterest: volunteerInterest.trim(),
      achievementNote:
        achievementNote.trim() ||
        `বারুয়াখালী উচ্চ বিদ্যালয়ের এসএসসি ${sscBatch} ব্যাচের নিবন্ধিত প্রাক্তন শিক্ষার্থী।`,
    };

    onRegister(newMember);
    onNavigate(`/alumni/${newId}`);
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/alumni')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            প্রাক্তন শিক্ষার্থী ডিরেক্টরিতে ফিরে যান
          </button>
          <span className="text-xs text-stone-500">অ্যালামনাই নিবন্ধন পেজ</span>
        </div>

        <div className="mt-8 bg-white border border-stone-200 p-6 sm:p-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C]">
            প্রাক্তন শিক্ষার্থী (Alumni) নিবন্ধন ফরম
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            আপনার তথ্য পূরণ করে সাবমিট করলে ডিরেক্টরিতে আপনার নিজস্ব ডেডিকেটেড প্রোফাইল পেজ তৈরি হয়ে যাবে।
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  পূর্ণ নাম *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: মো. জাহিদুল ইসলাম"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    এসএসসি ব্যাচ *
                  </label>
                  <input
                    type="text"
                    required
                    value={sscBatch}
                    onChange={(e) => setSscBatch(e.target.value)}
                    placeholder="যেমন: ২০০৫"
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    বিভাগ *
                  </label>
                  <select
                    value={group}
                    onChange={(e) =>
                      setGroup(e.target.value as AlumniMember['group'])
                    }
                    className="w-full px-2.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  >
                    <option value="বিজ্ঞান বিভাগ">বিজ্ঞান</option>
                    <option value="ব্যবসায় শিক্ষা বিভাগ">ব্যবসায় শিক্ষা</option>
                    <option value="মানবিক বিভাগ">মানবিক</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  পেশাগত ক্যাটাগরি *
                </label>
                <select
                  value={professionCategory}
                  onChange={(e) =>
                    setProfessionCategory(
                      e.target.value as AlumniMember['professionCategory']
                    )
                  }
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                >
                  <option value="ডাক্তার">ডাক্তার / চিকিৎসক</option>
                  <option value="প্রকৌশলী">প্রকৌশলী / আইটি বিশেষজ্ঞ</option>
                  <option value="শিক্ষক">শিক্ষক / গবেষক</option>
                  <option value="ব্যাংকার">ব্যাংকার / আর্থিক কর্মকর্তা</option>
                  <option value="সরকারি কর্মকর্তা">সরকারি কর্মকর্তা / বিসিএস</option>
                  <option value="উদ্যোক্তা">ব্যবসায়ী / উদ্যোক্তা</option>
                  <option value="প্রবাসী পেশাজীবী">প্রবাসী পেশাজীবী (NRB)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  বর্তমান পদবি (Designation) *
                </label>
                <input
                  type="text"
                  required
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="যেমন: সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  কর্মস্থল / প্রতিষ্ঠানের নাম
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="যেমন: বাংলাদেশ ব্যাংক / ঢাকা মেডিকেল"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    বর্তমান শহর
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="ঢাকা / লন্ডন"
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    দেশ
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="বাংলাদেশ"
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  মোবাইল / হোয়াটসঅ্যাপ নম্বর
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  ইমেইল ঠিকানা
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isExpatriate}
                  onChange={(e) => setIsExpatriate(e.target.checked)}
                  className="w-4 h-4 accent-[#0F2D3C]"
                />
                আমি বর্তমানে প্রবাসে (Expatriate / NRB Alumni) অবস্থান করছি
              </label>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                উচ্চশিক্ষা ও বিশ্ববিদ্যালয়/কলেজের নাম
              </label>
              <input
                type="text"
                value={higherEducation}
                onChange={(e) => setHigherEducation(e.target.value)}
                placeholder="যেমন: বিএসসি ও এমএসসি, ঢাকা বিশ্ববিদ্যালয়"
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                বিদ্যালয়ের কোন উন্নয়নমূলক কাজে যুক্ত হতে আগ্রহী?
              </label>
              <input
                type="text"
                value={volunteerInterest}
                onChange={(e) => setVolunteerInterest(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                বিদ্যালয়ের স্মৃতিচারণ ও সংক্ষিপ্ত পরিচিতি
              </label>
              <textarea
                rows={3}
                value={schoolMemories}
                onChange={(e) => setSchoolMemories(e.target.value)}
                placeholder="বারুয়াখালী উচ্চ বিদ্যালয়ে আপনার শিক্ষাজীবনের প্রিয় স্মৃতি বা অনুভূতির কথা লিখুন..."
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                পেশাগত অর্জন বা পরিচিতি নোট
              </label>
              <input
                type="text"
                value={achievementNote}
                onChange={(e) => setAchievementNote(e.target.value)}
                placeholder="এক লাইনে আপনার পেশাগত পরিচিতি..."
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/alumni')}
                className="px-4 py-2.5 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
              >
                বাতিল করুন
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
              >
                প্রোফাইল তৈরি করুন
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. DEDICATED HEADMASTER PROFILE PAGE (/leadership/:id)
============================================================================ */
interface HeadmasterDetailProps {
  headmaster: HeadmasterRecord;
  allHeadmasters: HeadmasterRecord[];
  onNavigate: (path: string) => void;
}

export const HeadmasterDetailPage: React.FC<HeadmasterDetailProps> = ({
  headmaster,
  allHeadmasters,
  onNavigate,
}) => {
  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            বিদ্যালয় পরিচিতি ও ইতিহাসে ফিরে যান
          </button>
          <span className="text-xs text-stone-500 font-mono-tabular">
            প্রধান শিক্ষকের প্রোফাইল · {headmaster.tenure}
          </span>
        </div>

        <div className="mt-8 bg-white border border-stone-200 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-stone-200">
            <div className="w-24 h-28 shrink-0 border border-stone-300 bg-stone-200 overflow-hidden">
              <img
                src={CAMPUS_IMAGES.headmastersArchivalPlaque}
                alt={headmaster.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: headmaster.cropPosition,
                  transform: 'scale(2.2)',
                  transformOrigin: headmaster.cropPosition,
                }}
              />
            </div>

            <div>
              <div className="text-xs font-mono-tabular text-[#065F46] font-medium">
                {headmaster.role}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C] mt-1">
                {headmaster.name}{' '}
                <span className="text-base font-normal text-stone-500">
                  ({headmaster.qualification})
                </span>
              </h1>
              <p className="text-xs font-mono-tabular text-stone-600 mt-1">
                কার্যকাল: {headmaster.tenure}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6 text-sm text-stone-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2">
                জীবনী ও প্রাতিষ্ঠানিক নেতৃত্ব
              </h2>
              <p>{headmaster.biography}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2.5">
                উল্লেখযোগ্য অবদান ও মাইলফলকসমূহ
              </h2>
              <ul className="space-y-2 list-disc pl-5">
                {headmaster.keyAchievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* All Headmasters Lineage Links */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-[#0F2D3C] mb-4">
            ১৯৯২ – বর্তমান: সকল প্রধান শিক্ষকগণের প্রোফাইল
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allHeadmasters.map((hm) => (
              <button
                key={hm.id}
                type="button"
                onClick={() => onNavigate(`/leadership/${hm.id}`)}
                className={`p-4 border text-left flex items-center justify-between gap-3 transition-colors ${
                  hm.id === headmaster.id
                    ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div>
                  <div className="text-sm font-bold">{hm.name}</div>
                  <div
                    className={`text-xs mt-0.5 font-mono-tabular ${
                      hm.id === headmaster.id ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    {hm.tenure}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. DEDICATED FACULTY PROFILE PAGE (/faculty/:id)
============================================================================ */
interface FacultyDetailProps {
  teacher: TeacherProfile;
  allTeachers: TeacherProfile[];
  onNavigate: (path: string) => void;
}

export const FacultyDetailPage: React.FC<FacultyDetailProps> = ({
  teacher,
  allTeachers,
  onNavigate,
}) => {
  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/academics')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            একাডেমিক ও শিক্ষক তালিকায় ফিরে যান
          </button>
          <span className="text-xs text-stone-500">শিক্ষক প্রোফাইল</span>
        </div>

        <div className="mt-8 bg-white border border-stone-200 p-6 sm:p-10">
          <div className="pb-6 border-b border-stone-200">
            <div className="text-xs text-[#065F46] font-medium">
              {teacher.designation} · {teacher.joinedYear}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C] mt-1">
              {teacher.name}
            </h1>
            <p className="text-sm text-stone-600 mt-1">
              শিক্ষাগত যোগ্যতা: {teacher.qualification}
            </p>
          </div>

          <div className="mt-6 space-y-5 text-sm text-stone-700 leading-relaxed">
            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-1">
                পাঠদানের বিষয় ও অনুষদ
              </h2>
              <p>{teacher.subject}</p>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0F2D3C] mb-1">
                একাডেমিক দায়িত্ব ও পরিচিতি
              </h2>
              <p>{teacher.bio}</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-stone-400 block">পাঠদানকৃত শ্রেণিসমূহ:</span>
              <span className="font-medium text-stone-900 mt-0.5 block">
                {teacher.classesTaught}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">দপ্তর / কক্ষ:</span>
              <span className="font-medium text-stone-900 mt-0.5 block">
                {teacher.roomOrDept}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-base font-bold text-[#0F2D3C] mb-4">
            অন্যান্য শিক্ষকমণ্ডলী
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allTeachers
              .filter((t) => t.id !== teacher.id)
              .map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onNavigate(`/faculty/${other.id}`)}
                  className="p-4 bg-white border border-stone-200 hover:border-stone-400 transition-colors text-left flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-stone-900">
                      {other.name}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {other.designation} · {other.subject}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   6. DEDICATED NOTICE DETAIL PAGE (/notices/:id)
============================================================================ */
interface NoticeDetailPageProps {
  notice: NoticeItem;
  allNotices: NoticeItem[];
  onNavigate: (path: string) => void;
}

export const NoticeDetailPage: React.FC<NoticeDetailPageProps> = ({
  notice,
  allNotices,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = `${SCHOOL_IDENTITY.nameBn} (EIIN: ${SCHOOL_IDENTITY.eiin})\nস্মারক নং: ${notice.refNo} | তারিখ: ${notice.date}\n\nবিষয়: ${notice.title}\n\n${notice.fullText}\n\nস্বাক্ষরিত:\n${notice.signatory}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadText = () => {
    const content = `${SCHOOL_IDENTITY.nameBn} (${SCHOOL_IDENTITY.nameEn})\nEIIN: ${SCHOOL_IDENTITY.eiin} | MPO: ${SCHOOL_IDENTITY.mpoCode}\nস্মারক নং: ${notice.refNo} | তারিখ: ${notice.date}\n\nবিষয়: ${notice.title}\n\n${notice.fullText}\n\nস্বাক্ষরিত:\n${notice.signatory}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BHS_Notice_${notice.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/notices')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            সকল নোটিশের তালিকায় ফিরে যান
          </button>
          <span className="text-xs font-mono-tabular text-stone-500">
            স্মারক: {notice.refNo}
          </span>
        </div>

        {/* Official School Letterhead Document */}
        <div className="mt-8 bg-white border border-stone-300 p-6 sm:p-10">
          <div className="text-center pb-6 border-b border-stone-300">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C]">
              {SCHOOL_IDENTITY.nameBn}
            </h1>
            <p className="text-xs text-stone-600 mt-1">
              {SCHOOL_IDENTITY.locationBn}
            </p>
            <p className="text-xs font-mono-tabular text-stone-500 mt-1">
              স্থাপিত: ১৯৯২ খ্রিস্টাব্দ · EIIN: {SCHOOL_IDENTITY.eiin} · MPO কোড:{' '}
              {SCHOOL_IDENTITY.mpoCode}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs text-stone-600 border-b border-stone-200 font-mono-tabular">
            <span>স্মারক নং: {notice.refNo}</span>
            <span>প্রকাশের তারিখ: {notice.date}</span>
          </div>

          <div className="my-8">
            <div className="text-xs text-[#065F46] font-medium mb-2">
              {notice.categoryLabel}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mb-5">
              বিষয়: {notice.title}
            </h2>
            <p className="text-sm sm:text-base text-stone-800 leading-relaxed whitespace-pre-line">
              {notice.fullText}
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-xs text-stone-500">
              অনুলিপি: নোটিশ বোর্ড, শিক্ষক মিলনায়তন ও অফিশিয়াল ওয়েব পোর্টাল আর্কাইভ।
            </div>
            <div className="text-right">
              <div className="inline-block border-t border-stone-400 pt-2 text-sm font-semibold text-stone-900">
                {notice.signatory}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-stone-200 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              প্রিন্ট / PDF সংরক্ষণ করুন
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-300 text-stone-800 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              ডাউনলোড (.TXT)
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-300 text-stone-700 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? 'কপি হয়েছে' : 'টেক্সট কপি করুন'}
            </button>
          </div>
        </div>

        {/* Other Notices */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-[#0F2D3C] mb-4">
            অন্যান্য বিজ্ঞপ্তিসমূহ
          </h3>
          <div className="space-y-2.5">
            {allNotices
              .filter((n) => n.id !== notice.id)
              .map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onNavigate(`/notices/${other.id}`)}
                  className="w-full p-4 bg-white border border-stone-200 hover:border-stone-400 transition-colors text-left flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-stone-500 font-mono-tabular">
                      {other.date} · {other.categoryLabel}
                    </div>
                    <div className="text-sm font-bold text-stone-900 mt-0.5">
                      {other.title}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   7. DEDICATED DONATION RECEIPT PAGE (/donate/receipt/:id)
============================================================================ */
interface ReceiptDetailPageProps {
  donor: DonorRecord;
  onNavigate: (path: string) => void;
}

export const DonationReceiptPage: React.FC<ReceiptDetailPageProps> = ({
  donor,
  onNavigate,
}) => {
  return (
    <div className="py-10 sm:py-14 bg-[#FBF9F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-stone-200">
          <button
            type="button"
            onClick={() => onNavigate('/donate')}
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            অনুদান ও বৃত্তি তহবিল পেজে ফিরে যান
          </button>
          <span className="text-xs font-mono-tabular text-[#065F46] font-medium">
            রসিদ নং: BHS-REC-{donor.id.toUpperCase()}
          </span>
        </div>

        <div className="mt-8 bg-white border border-stone-300 p-6 sm:p-10">
          <div className="text-center pb-6 border-b border-stone-200">
            <div className="text-xs font-mono-tabular uppercase tracking-widest text-[#065F46]">
              অফিশিয়াল অনুদান প্রাপ্তি স্বীকার রসিদ
            </div>
            <h1 className="text-2xl font-bold text-[#0F2D3C] mt-1">
              {SCHOOL_IDENTITY.nameBn} — উন্নয়ন ও বৃত্তি তহবিল
            </h1>
            <p className="text-xs text-stone-600 mt-1">
              {SCHOOL_IDENTITY.locationBn} · EIIN: {SCHOOL_IDENTITY.eiin}
            </p>
          </div>

          <div className="my-6 divide-y divide-stone-200 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">দাতার নাম:</span>
              <span className="font-bold text-stone-900 text-right">
                {donor.isAnonymous
                  ? 'নাম প্রকাশে অনিচ্ছুক দাতা (রসিদে সংরক্ষিত)'
                  : donor.name}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">ব্যাচ / পরিচিতি:</span>
              <span className="text-stone-800 text-right">{donor.affiliation}</span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">অনুদানের তহবিল খাত:</span>
              <span className="font-semibold text-[#0F2D3C] text-right">
                {donor.fundName}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">অনুদানের পরিমাণ:</span>
              <span className="text-lg font-bold text-[#065F46] font-mono-tabular text-right">
                ৳ {donor.amount.toLocaleString('bn-BD')} BDT
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">সম্মাননা ক্যাটাগরি:</span>
              <span className="text-stone-800 font-medium text-right">
                {donor.tier}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">পেমেন্ট মাধ্যম ও TrxID:</span>
              <span className="font-mono-tabular text-stone-800 text-right">
                {donor.paymentMethod} · {donor.trxId}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-stone-500">তারিখ:</span>
              <span className="font-mono-tabular text-stone-800 text-right">
                {donor.date}
              </span>
            </div>
          </div>

          {donor.message && (
            <div className="p-4 bg-[#FBF9F5] border border-stone-200 text-xs italic text-stone-700 mb-6">
              দাতার বার্তা: “{donor.message}”
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              রসিদ প্রিন্ট / PDF সংরক্ষণ করুন
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/donate')}
              className="px-4 py-2 text-xs font-medium text-stone-700 hover:text-stone-950"
            >
              দাতা সম্মাননা তালিকায় ফিরে যান
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
