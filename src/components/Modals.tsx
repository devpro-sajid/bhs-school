import React, { useState } from 'react';
import { X, Printer, Check, Copy, FileText, Download } from 'lucide-react';
import {
  NoticeItem,
  DonorRecord,
  AlumniMember,
  GalleryPhoto,
  SCHOOL_IDENTITY,
} from '../data/schoolData';

interface NoticeModalProps {
  notice: NoticeItem | null;
  onClose: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ notice, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!notice) return null;

  const handleCopy = () => {
    const text = `${SCHOOL_IDENTITY.nameBn} (EIIN: ${SCHOOL_IDENTITY.eiin})\nস্মারক নং: ${notice.refNo} | তারিখ: ${notice.date}\n\nবিষয়: ${notice.title}\n\n${notice.fullText}\n\nস্বাক্ষরিত:\n${notice.signatory}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadText = () => {
    const content = `====================================================================
${SCHOOL_IDENTITY.nameBn} (${SCHOOL_IDENTITY.nameEn})
স্থাপিত: ${SCHOOL_IDENTITY.estDateBn} | EIIN: ${SCHOOL_IDENTITY.eiin} | MPO: ${SCHOOL_IDENTITY.mpoCode}
ঠিকানা: ${SCHOOL_IDENTITY.locationBn}
====================================================================

স্মারক নং: ${notice.refNo}
তারিখ: ${notice.date}
বিভাগ: ${notice.categoryLabel}

বিষয়: ${notice.title}

বিবরণ:
${notice.fullText}

--------------------------------------------------------------------
স্বাক্ষরিত:
${notice.signatory}
====================================================================`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BHS_Notice_${notice.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#FBF9F5] border border-stone-300 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2D3C] text-white">
          <div className="text-xs tracking-wider uppercase font-mono-tabular text-stone-300">
            অফিশিয়াল বিজ্ঞপ্তি · স্মারক: {notice.refNo}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          <div className="text-center pb-6 border-b border-stone-300">
            <h3 className="text-2xl font-bold text-[#0F2D3C]">
              {SCHOOL_IDENTITY.nameBn}
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              {SCHOOL_IDENTITY.locationBn}
            </p>
            <p className="text-xs font-mono-tabular text-stone-500 mt-1">
              স্থাপিত: ১৯৯২ খ্রিস্টাব্দ · EIIN: {SCHOOL_IDENTITY.eiin} · MPO কোড: {SCHOOL_IDENTITY.mpoCode}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs text-stone-600 border-b border-stone-200 font-mono-tabular">
            <span>স্মারক নং: {notice.refNo}</span>
            <span>প্রকাশের তারিখ: {notice.date}</span>
          </div>

          <div className="my-6">
            <p className="text-xs text-[#065F46] font-medium mb-2">
              {notice.categoryLabel}
            </p>
            <h4 className="text-xl font-bold text-stone-900 mb-4">
              বিষয়: {notice.title}
            </h4>
            <p className="text-base text-stone-800 leading-relaxed whitespace-pre-line">
              {notice.fullText}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-xs text-stone-500">
              অনুলিপি: নোটিশ বোর্ড, শিক্ষক মিলনায়তন ও অফিশিয়াল ওয়েব পোর্টাল আর্কাইভ।
            </div>
            <div className="text-right">
              <div className="inline-block border-t border-stone-400 pt-2 text-sm font-semibold text-stone-900">
                {notice.signatory}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-stone-100 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              প্রিন্ট / PDF সংরক্ষণ
            </button>
            <button
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-stone-300 text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              কপি ডাউনলোড (.TXT)
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'কপি হয়েছে' : 'টেক্সট কপি'}
            </button>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};

interface ReceiptModalProps {
  donor: DonorRecord | null;
  onClose: () => void;
}

export const DonationReceiptModal: React.FC<ReceiptModalProps> = ({ donor, onClose }) => {
  if (!donor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl bg-[#FBF9F5] border border-stone-300 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#065F46] text-white">
          <div className="text-xs tracking-wider uppercase font-mono-tabular">
            অনুদান প্রাপ্তি স্বীকার রসিদ · রসিদ নং: BHS-REC-{donor.id.toUpperCase()}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-emerald-100 hover:text-white transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="text-center pb-5 border-b border-stone-300">
            <h3 className="text-xl font-bold text-[#0F2D3C]">
              {SCHOOL_IDENTITY.nameBn} — উন্নয়ন ও বৃত্তি তহবিল
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              {SCHOOL_IDENTITY.locationBn} · EIIN: {SCHOOL_IDENTITY.eiin}
            </p>
          </div>

          <div className="my-6 space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">দাতার নাম:</span>
              <span className="font-semibold text-stone-900">
                {donor.isAnonymous ? 'নাম প্রকাশে অনিচ্ছুক দাতা (রসিদে সংরক্ষিত)' : donor.name}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">ব্যাচ / পরিচিতি:</span>
              <span className="text-stone-800">{donor.affiliation}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">অনুদানের তহবিল খাত:</span>
              <span className="font-medium text-[#0F2D3C] text-right">{donor.fundName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">অনুদানের পরিমাণ:</span>
              <span className="text-lg font-bold text-[#065F46] font-mono-tabular">
                ৳ {donor.amount.toLocaleString('bn-BD')} BDT
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">সম্মাননা ক্যাটাগরি:</span>
              <span className="text-stone-800 font-medium">{donor.tier}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">পেমেন্ট মাধ্যম ও TrxID:</span>
              <span className="font-mono-tabular text-stone-800">
                {donor.paymentMethod} · {donor.trxId}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-stone-200">
              <span className="text-stone-500">জমার তারিখ:</span>
              <span className="font-mono-tabular text-stone-800">{donor.date}</span>
            </div>
            {donor.message && (
              <div className="pt-2">
                <span className="text-xs text-stone-500 block mb-1">দাতার শুভেচ্ছা বার্তা:</span>
                <p className="text-sm italic text-stone-700 bg-stone-100 p-3 border border-stone-200">
                  “{donor.message}”
                </p>
              </div>
            )}
          </div>

          <div className="p-4 bg-stone-100 border border-stone-200 text-xs text-stone-600 leading-relaxed">
            বারুয়াখালী উচ্চ বিদ্যালয়ের সার্বিক উন্নয়ন ও শিক্ষার্থীদের আলোকিত ভবিষ্যৎ গঠনে আপনার এই মহানুভব অনুদানের জন্য প্রধান শিক্ষক ও ম্যানেজিং কমিটির পক্ষ থেকে আন্তরিক কৃতজ্ঞতা।
          </div>
        </div>

        <div className="px-6 py-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            রসিদ প্রিন্ট / সংরক্ষণ করুন
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-stone-700 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0"
          >
            সম্পন্ন
          </button>
        </div>
      </div>
    </div>
  );
};

interface AlumniRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (member: AlumniMember) => void;
}

export const AlumniRegisterModal: React.FC<AlumniRegisterModalProps> = ({
  isOpen,
  onClose,
  onRegister,
}) => {
  const [name, setName] = useState('');
  const [sscBatch, setSscBatch] = useState('২০১০');
  const [professionCategory, setProfessionCategory] =
    useState<AlumniMember['professionCategory']>('প্রকৌশলী');
  const [designation, setDesignation] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('');
  const [country, setCountry] = useState('বাংলাদেশ');
  const [isExpatriate, setIsExpatriate] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [volunteerInterest, setVolunteerInterest] = useState(
    'মেধাবৃত্তি ও ক্যারিয়ার গাইডলাইন কর্মশালা'
  );
  const [achievementNote, setAchievementNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !designation.trim()) return;

    const newMember: AlumniMember = {
      id: `al-${Date.now()}`,
      name: name.trim(),
      sscBatch: sscBatch.trim(),
      group: 'বিজ্ঞান বিভাগ',
      professionCategory,
      designation: designation.trim(),
      organization: organization.trim() || 'স্বতন্ত্র পেশাজীবী',
      location: location.trim() || 'ঢাকা',
      country: country.trim() || 'বাংলাদেশ',
      isExpatriate,
      phone: phone.trim() || '+880 1XXX-XXXXXX',
      email: email.trim() || 'alumni@baruakhalihighschool.edu.bd',
      higherEducation: 'স্নাতক ও স্নাতকোত্তর সম্পন্ন',
      schoolMemories:
        'বারুয়াখালী উচ্চ বিদ্যালয়ের শিক্ষকদের আদর্শ ও সহপাঠীদের স্মৃতি আমার জীবনের অন্যতম অনুপ্রেরণা।',
      volunteerInterest: volunteerInterest.trim(),
      achievementNote:
        achievementNote.trim() ||
        `বারুয়াখালী উচ্চ বিদ্যালয়ের এসএসসি ${sscBatch} ব্যাচের নিবন্ধিত প্রাক্তন শিক্ষার্থী।`,
    };

    onRegister(newMember);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#FBF9F5] border border-stone-300 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2D3C] text-white">
          <div className="text-sm font-semibold">
            প্রাক্তন শিক্ষার্থী (Alumni) অনলাইন নিবন্ধন ফরম
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-4">
          <p className="text-xs text-stone-600 pb-3 border-b border-stone-200">
            ১৯৯২ সাল থেকে অদ্যাবধি বারুয়াখালী উচ্চ বিদ্যালয়ের সকল ব্যাচের দেশ ও প্রবাসের প্রাক্তন শিক্ষার্থীদের অফিশিয়াল ডিজিটাল ডিরেক্টরিতে যুক্ত হওয়ার জন্য নিচের তথ্যগুলো পূরণ করুন।
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                পূর্ণ নাম (বাংলায় বা ইংরেজিতে) *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মো. জাহিদুল ইসলাম"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                এসএসসি ব্যাচ (পাসের সাল) *
              </label>
              <input
                type="text"
                required
                value={sscBatch}
                onChange={(e) => setSscBatch(e.target.value)}
                placeholder="যেমন: ২০০৫ বা ২০১৮"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
              />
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
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              >
                <option value="ডাক্তার">ডাক্তার / চিকিৎসক</option>
                <option value="প্রকৌশলী">প্রকৌশলী / আইটি বিশেষজ্ঞ</option>
                <option value="শিক্ষক">শিক্ষক / গবেষক</option>
                <option value="ব্যাংকার">ব্যাংকার / আর্থিক কর্মকর্তা</option>
                <option value="সরকারি কর্মকর্তা">সরকারি কর্মকর্তা / বিসিএস</option>
                <option value="উদ্যোক্তা">ব্যবসায়ী / উদ্যোক্তা</option>
                <option value="প্রবাসী পেশাজীবী">প্রবাসী পেশাজীবী (NRB Alumni)</option>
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
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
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
                placeholder="যেমন: বাংলাদেশ ব্যাংক / ঢাকা বিশ্ববিদ্যালয়"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                বর্তমান শহর ও দেশ
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="শহর (যেমন: ঢাকা / লন্ডন)"
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="দেশ (যেমন: বাংলাদেশ)"
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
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
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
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
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-1">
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
              বিদ্যালয়ের কোন উন্নয়নমূলক কাজে যুক্ত হতে আগ্রহী?
            </label>
            <input
              type="text"
              value={volunteerInterest}
              onChange={(e) => setVolunteerInterest(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              সংক্ষিপ্ত পরিচিতি বা স্মৃতিচারণ (ঐচ্ছিক)
            </label>
            <textarea
              rows={2}
              value={achievementNote}
              onChange={(e) => setAchievementNote(e.target.value)}
              placeholder="বিদ্যালয়ের স্মৃতি বা বর্তমান পেশাগত অর্জন সম্পর্কে এক লাইনে লিখুন..."
              className="w-full px-3 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
            />
          </div>

          <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              বাতিল করুন
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
            >
              ডিরেক্টরিতে নাম যুক্ত করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExecutiveProposalModal: React.FC<ProposalModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl bg-[#FBF9F5] border border-stone-300 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2D3C] text-white">
          <div>
            <div className="text-xs text-stone-300 font-mono-tabular">
              Prepared by: Sajidur Rahman · তারিখ: ৮ ডিসেম্বর, ২০২৬
            </div>
            <h3 className="text-base font-bold mt-0.5">
              প্রধান শিক্ষক ও ম্যানেজিং কমিটির নিকট উপস্থাপনের জন্য ওয়েবসাইট রিসার্চ ও বাস্তবায়ন প্রস্তাবনা
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6 text-sm text-stone-800">
          <div className="p-4 bg-white border border-stone-200">
            <h4 className="text-base font-bold text-[#0F2D3C] mb-2">
              ০১. প্রস্তাবনার মূল উদ্দেশ্য (Executive Summary)
            </h4>
            <p className="leading-relaxed text-stone-700">
              নবাবগঞ্জ উপজেলার বারুয়াখালী ইউনিয়নের প্রাণকেন্দ্রে অবস্থিত বারুয়াখালী উচ্চ বিদ্যালয় (EIIN: 108286) ১৯৯২ সাল থেকে শিক্ষা বিস্তারে গৌরবোজ্জ্বল ভূমিকা পালন করে আসছে। এই প্রকল্পের উদ্দেশ্য কোনো জটিল বা ব্যয়বহুল স্কুল ইআরপি (ERP) তৈরি করা নয়—যা শিক্ষকদের দৈনন্দিন কাজের চাপ বাড়াবে; বরং একটি দ্রুতগতির, তথ্যসমৃদ্ধ পাবলিক ইনফরমেশন হাব, ম্যানেজিং কমিটি পোর্টাল, প্রাক্তন শিক্ষার্থী ডিরেক্টরি (Alumni Hub) এবং স্বচ্ছ স্কুল ফান্ড ডোনেশন প্ল্যাটফর্ম বাস্তবায়ন করা।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-stone-200">
              <h4 className="text-sm font-bold text-[#0F2D3C] mb-2">
                ০২. বর্তমান ডিজিটাল উপস্থিতির সীমাবদ্ধতা (Audit)
              </h4>
              <ul className="space-y-2 text-xs text-stone-700 list-disc pl-4">
                <li>
                  <strong>স্থবির সরকারি পোর্টাল:</strong> ঢাকা শিক্ষা বোর্ডের সাব-ডোমেইন পেজ (deb108286) অত্যন্ত ধীরগতির ও সেকেলে।
                </li>
                <li>
                  <strong>ফিচারের অভাব:</strong> বর্তমান প্ল্যাটফর্মে ম্যানেজিং কমিটির পরিচিতি, প্রাক্তন শিক্ষার্থীদের ডাটাবেস ও অনলাইন ফান্ড সংগ্রহের কোনো ব্যবস্থা নেই।
                </li>
                <li>
                  <strong>তথ্যের বিক্ষিপ্ততা:</strong> উইকিপিডিয়া বা সোশ্যাল মিডিয়ায় বিচ্ছিন্ন তথ্য থাকলেও অফিশিয়াল ও নিরাপদ প্রাতিষ্ঠানিক গেটওয়ে নেই।
                </li>
              </ul>
            </div>

            <div className="p-4 bg-white border border-stone-200">
              <h4 className="text-sm font-bold text-[#065F46] mb-2">
                ০৩. প্রধান শিক্ষক ও কমিটির জন্য ৪টি মূল সুবিধা
              </h4>
              <ul className="space-y-2 text-xs text-stone-700 list-disc pl-4">
                <li>
                  <strong>রক্ষণাবেক্ষণের ঝামেলা নেই:</strong> শিক্ষকদের কোনো প্রোগ্রামিং জ্ঞানের প্রয়োজন হবে না; সহজ ইন্টারফেসে নোটিশ ও তথ্য আপডেট করা যাবে।
                </li>
                <li>
                  <strong>প্রবাসী ও দেশীয় অ্যালামনাই সংযোগ:</strong> যুক্তরাষ্ট্র, ইউরোপ, মধ্যপ্রাচ্য ও ঢাকায় প্রতিষ্ঠিত প্রাক্তন শিক্ষার্থীদের এক প্ল্যাটফর্মে আনা।
                </li>
                <li>
                  <strong>স্বচ্ছ অনুদান ও বৃত্তি তহবিল:</strong> বিজ্ঞানাগার, ডিজিটাল ল্যাব ও দরিদ্র মেধাবী শিক্ষার্থীদের বৃত্তির জন্য সরাসরি ব্যাংক ও মোবাইল ব্যাংকিং অনুদান।
                </li>
                <li>
                  <strong>শতভাগ প্রাতিষ্ঠানিক স্বচ্ছতা:</strong> ম্যানেজিং কমিটি ও প্রধান শিক্ষকের নেতৃত্বের পরম্পরা বিশ্বমঞ্চে তুলে ধরা।
                </li>
              </ul>
            </div>
          </div>

          <div className="p-4 bg-white border border-stone-200">
            <h4 className="text-sm font-bold text-[#0F2D3C] mb-3">
              ০৪. বাস্তবায়ন প্রক্রিয়া ও ৫ সপ্তাহের কর্মপরিকল্পনা (Work Plan)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-[#FBF9F5] border border-stone-200">
                <div className="font-mono-tabular font-bold text-[#0F2D3C]">Phase 01 · সপ্তাহ ১</div>
                <div className="font-semibold text-stone-900 mt-1">প্রোটোটাইপ ডেমো প্রদর্শন</div>
                <p className="text-stone-600 mt-1">
                  এই লাইভ ইন্টারেক্টিভ প্রোটোটাইপটি প্রধান শিক্ষক ও কমিটির সামনে প্রদর্শন ও প্রাথমিক অনুমোদন গ্রহণ।
                </p>
              </div>
              <div className="p-3 bg-[#FBF9F5] border border-stone-200">
                <div className="font-mono-tabular font-bold text-[#0F2D3C]">Phase 02 · সপ্তাহ ২</div>
                <div className="font-semibold text-stone-900 mt-1">আনুষ্ঠানিক তথ্য সংগ্রহ</div>
                <p className="text-stone-600 mt-1">
                  কমিটির পূর্ণাঙ্গ তালিকা, শিক্ষক তালিকা, অফিশিয়াল ব্যাংকিং হিসাব ও হাই-রেজোলিউশন ছবি সংগ্রহ।
                </p>
              </div>
              <div className="p-3 bg-[#FBF9F5] border border-stone-200">
                <div className="font-mono-tabular font-bold text-[#0F2D3C]">Phase 03 · সপ্তাহ ৩–৪</div>
                <div className="font-semibold text-stone-900 mt-1">চূড়ান্ত ডেভেলপমেন্ট</div>
                <p className="text-stone-600 mt-1">
                  সকল ভেরিফায়েড কনটেন্ট, নোটিশ আর্কাইভ ও অ্যালামনাই ডাটাবেস সংযুক্ত করে চূড়ান্ত সংস্করণ প্রস্তুত।
                </p>
              </div>
              <div className="p-3 bg-[#FBF9F5] border border-stone-200">
                <div className="font-mono-tabular font-bold text-[#065F46]">Phase 04 · সপ্তাহ ৫</div>
                <div className="font-semibold text-stone-900 mt-1">ডোমেইন সংযোগ ও লঞ্চ</div>
                <p className="text-stone-600 mt-1">
                  baruakhalihighschool.edu.bd ডোমেইনে কানেক্ট করা, অফিস সহকারীকে প্রশিক্ষণ প্রদান ও শুভ উদ্বোধন।
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white border border-stone-200">
            <h4 className="text-sm font-bold text-[#0F2D3C] mb-2">
              ০৫. বিদ্যালয় কর্তৃপক্ষের নিকট হতে প্রয়োজনীয় তথ্যের চেকলিস্ট
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
              <div>১. ম্যানেজিং কমিটির সভাপতি ও সকল সদস্যের পূর্ণ নাম, পদবি, মোবাইল ও ছবি।</div>
              <div>২. সকল শিক্ষক ও কর্মচারীদের নাম, পদবি, শিক্ষাগত যোগ্যতা ও বিষয়ের তালিকা।</div>
              <div>৩. অনুদান গ্রহণের জন্য বিদ্যালয়ের অফিশিয়াল ব্যাংক হিসাব ও বিকাশ/নগদ নম্বর।</div>
              <div>৪. প্রধান শিক্ষকের স্বাক্ষরযুক্ত আনুষ্ঠানিক শুভেচ্ছা বাণী ও বর্তমান ডোমেইন ক্রেডেনশিয়াল।</div>
            </div>
          </div>

          <div className="p-4 bg-stone-100 border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-stone-900">প্রস্তাবনা প্রস্তুতকারক ও কারিগরি সমন্বয়ক:</span>{' '}
              Sajidur Rahman · ওয়েব পোর্টাল ও ডিজিটাল রূপান্তর পরামর্শক
            </div>
            <div className="font-mono-tabular text-stone-700">
              +8801868061206 · sajidurrahman4u@gmail.com · devprosajid.web.app
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            প্রস্তাবনা প্রিন্ট করুন
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-stone-700 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0"
          >
            ওয়েব পোর্টালে ফিরে যান
          </button>
        </div>
      </div>
    </div>
  );
};

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export const GalleryLightboxModal: React.FC<LightboxModalProps> = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl bg-stone-900 border border-stone-700 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 bg-stone-950 text-stone-200">
          <div className="text-xs text-stone-400">
            {photo.categoryLabel} · {photo.year}
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-white transition-colors"
            aria-label="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-stone-950 flex items-center justify-center max-h-[72vh] overflow-hidden">
          <img
            src={photo.imageUrl}
            alt={photo.title}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain"
          />
        </div>

        <div className="p-5 bg-stone-900 text-stone-100 border-t border-stone-800">
          <h4 className="text-base font-bold text-white">{photo.title}</h4>
          <p className="text-xs text-stone-300 mt-1">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
};
