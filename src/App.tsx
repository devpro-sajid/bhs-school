/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Menu,
  X,
  ZoomIn,
  Send,
  Check,
  FileText,
  Printer,
} from 'lucide-react';
import {
  SCHOOL_IDENTITY,
  CAMPUS_IMAGES,
  HEADMASTERS_LINEAGE,
  INITIAL_NOTICES,
  MANAGING_COMMITTEE,
  FACULTY_HIGHLIGHTS,
  INITIAL_ALUMNI,
  DONATION_FUNDS,
  INITIAL_DONORS,
  CAMPUS_GALLERY,
  AlumniMember,
  DonationFund,
  DonorRecord,
  GalleryPhoto,
} from './data/schoolData';
import { GalleryLightboxModal } from './components/Modals';
import { AlumniSection } from './components/AlumniSection';
import { DonationSection } from './components/DonationSection';
import {
  CommitteeMemberDetailPage,
  AlumniMemberDetailPage,
  AlumniRegistrationPage,
  HeadmasterDetailPage,
  FacultyDetailPage,
  NoticeDetailPage,
  DonationReceiptPage,
} from './components/DetailPages';

export default function App() {
  // Real multi-page client router using History API
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname;
    return path && path !== '' ? path : '/';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Notice Board filter state
  const [noticeTab, setNoticeTab] = useState<'all' | 'general' | 'exam' | 'alumni'>('all');

  // Managing Committee filter state
  const [committeeFilter, setCommitteeFilter] = useState<string>('সকল সদস্য');

  // Alumni Directory state
  const [alumniList, setAlumniList] = useState<AlumniMember[]>(() => {
    try {
      const saved = localStorage.getItem('bhs_alumni_v2');
      return saved ? JSON.parse(saved) : INITIAL_ALUMNI;
    } catch {
      return INITIAL_ALUMNI;
    }
  });

  // Donation Funds & Donors state
  const [funds, setFunds] = useState<DonationFund[]>(() => {
    try {
      const saved = localStorage.getItem('bhs_funds_v2');
      return saved ? JSON.parse(saved) : DONATION_FUNDS;
    } catch {
      return DONATION_FUNDS;
    }
  });

  const [donors, setDonors] = useState<DonorRecord[]>(() => {
    try {
      const saved = localStorage.getItem('bhs_donors_v2');
      return saved ? JSON.parse(saved) : INITIAL_DONORS;
    } catch {
      return INITIAL_DONORS;
    }
  });

  // Gallery filter & lightbox state
  const [galleryTab, setGalleryTab] = useState<
    'all' | 'campus' | 'academic' | 'events' | 'archive'
  >('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('ভর্তি ও একাডেমিক তথ্য');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    try {
      localStorage.setItem('bhs_alumni_v2', JSON.stringify(alumniList));
    } catch {
      // ignore storage errors
    }
  }, [alumniList]);

  useEffect(() => {
    try {
      localStorage.setItem('bhs_funds_v2', JSON.stringify(funds));
      localStorage.setItem('bhs_donors_v2', JSON.stringify(donors));
    } catch {
      // ignore storage errors
    }
  }, [funds, donors]);

  const handleRegisterAlumni = (newMember: AlumniMember) => {
    setAlumniList((prev) => [newMember, ...prev]);
  };

  const handleAddDonation = (newDonor: DonorRecord) => {
    setDonors((prev) => [newDonor, ...prev]);
    setFunds((prev) =>
      prev.map((fund) =>
        fund.id === newDonor.fundId
          ? {
              ...fund,
              raisedAmount: fund.raisedAmount + newDonor.amount,
              donorCount: fund.donorCount + 1,
            }
          : fund
      )
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;
    setContactSubmitted(true);
    setContactName('');
    setContactPhone('');
    setContactMessage('');
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  const isNavActive = (prefix: string) => {
    if (prefix === '/') return currentPath === '/';
    return currentPath === prefix || currentPath.startsWith(`${prefix}/`);
  };

  /* ==========================================================================
     ROUTE MATCHING & DEDICATED PAGE RENDERER
  ========================================================================== */
  const renderPageContent = () => {
    // 1. Dedicated Managing Committee Member Detail Page (/committee/:id)
    if (currentPath.startsWith('/committee/')) {
      const memberId = currentPath.replace('/committee/', '');
      const member =
        MANAGING_COMMITTEE.find((m) => m.id === memberId) ||
        MANAGING_COMMITTEE[0];
      return (
        <CommitteeMemberDetailPage
          member={member}
          allMembers={MANAGING_COMMITTEE}
          onNavigate={navigate}
        />
      );
    }

    // 2. Dedicated Alumni Registration Page (/alumni/register)
    if (currentPath === '/alumni/register') {
      return (
        <AlumniRegistrationPage
          onRegister={handleRegisterAlumni}
          onNavigate={navigate}
        />
      );
    }

    // 3. Dedicated Alumni Member Profile Page (/alumni/:id)
    if (currentPath.startsWith('/alumni/')) {
      const alumniId = currentPath.replace('/alumni/', '');
      const alumni =
        alumniList.find((a) => a.id === alumniId) || alumniList[0];
      return (
        <AlumniMemberDetailPage
          alumni={alumni}
          allAlumni={alumniList}
          onNavigate={navigate}
        />
      );
    }

    // 4. Dedicated Headmaster Profile Page (/leadership/:id)
    if (currentPath.startsWith('/leadership/')) {
      const hmId = currentPath.replace('/leadership/', '');
      const hm =
        HEADMASTERS_LINEAGE.find((h) => h.id === hmId) ||
        HEADMASTERS_LINEAGE[0];
      return (
        <HeadmasterDetailPage
          headmaster={hm}
          allHeadmasters={HEADMASTERS_LINEAGE}
          onNavigate={navigate}
        />
      );
    }

    // 5. Dedicated Faculty Profile Page (/faculty/:id)
    if (currentPath.startsWith('/faculty/')) {
      const facId = currentPath.replace('/faculty/', '');
      const teacher =
        FACULTY_HIGHLIGHTS.find((t) => t.id === facId) ||
        FACULTY_HIGHLIGHTS[0];
      return (
        <FacultyDetailPage
          teacher={teacher}
          allTeachers={FACULTY_HIGHLIGHTS}
          onNavigate={navigate}
        />
      );
    }

    // 6. Dedicated Notice Detail Page (/notices/:id)
    if (currentPath.startsWith('/notices/')) {
      const noticeId = currentPath.replace('/notices/', '');
      const notice =
        INITIAL_NOTICES.find((n) => n.id === noticeId) || INITIAL_NOTICES[0];
      return (
        <NoticeDetailPage
          notice={notice}
          allNotices={INITIAL_NOTICES}
          onNavigate={navigate}
        />
      );
    }

    // 7. Dedicated Donation Receipt Page (/donate/receipt/:id)
    if (currentPath.startsWith('/donate/receipt/')) {
      const donorId = currentPath.replace('/donate/receipt/', '');
      const donor = donors.find((d) => d.id === donorId) || donors[0];
      return <DonationReceiptPage donor={donor} onNavigate={navigate} />;
    }

    // 8. Dedicated About & History Page (/about)
    if (currentPath === '/about') {
      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl pb-8 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
                বিদ্যালয় পরিচিতি ও ইতিহাস (About Baruakhali High School)
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
                ১৯৯২ থেকে অদ্যাবধি শিক্ষা ও মানবিক মূল্যবোধের গৌরবময় যাত্রা
              </h1>
              <p className="text-base text-stone-600 mt-3 leading-relaxed">
                বারুয়াখালী, শিকারীপাড়া ও জয়কৃষ্ণপুর অঞ্চলের শিক্ষানুরাগী মানুষের উদ্যোগে ১ জানুয়ারি, ১৯৯২ সালে প্রতিষ্ঠিত বারুয়াখালী উচ্চ বিদ্যালয় আজ ঢাকা জেলার নবাবগঞ্জ উপজেলার অন্যতম ঐতিহ্যবাহী বিদ্যাপীঠ।
              </p>
            </div>

            {/* Two-Column Split: Headmaster Welcome + Verified Fact Table */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 bg-white border border-stone-200 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-stone-200">
                    <div className="w-24 h-28 shrink-0 border border-stone-300 bg-stone-200 overflow-hidden">
                      <img
                        src={CAMPUS_IMAGES.headmastersArchivalPlaque}
                        alt="মো. হারুন অর রশিদ — প্রধান শিক্ষক"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: '25% 74%',
                          transform: 'scale(2.2)',
                          transformOrigin: '25% 78%',
                        }}
                      />
                    </div>
                    <div>
                      <div className="text-xs font-mono-tabular text-[#065F46] font-semibold">
                        প্রধান শিক্ষকের শুভেচ্ছা বাণী
                      </div>
                      <h2 className="text-2xl font-bold text-[#0F2D3C] mt-1">
                        মো. হারুন অর রশিদ (বিএ, বিএড)
                      </h2>
                      <p className="text-xs text-stone-600 mt-1">
                        প্রধান শিক্ষক, বারুয়াখালী উচ্চ বিদ্যালয় (২৮ এপ্রিল, ২০২৪ – বর্তমান)
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 text-sm sm:text-base text-stone-700 leading-relaxed">
                    <p>
                      “১৯৯২ সালের ১ জানুয়ারি প্রতিষ্ঠার পর থেকে বারুয়াখালী উচ্চ বিদ্যালয় এই অঞ্চলের হাজারো পরিবারে শিক্ষার আলো ছড়িয়ে দিয়েছে। আমাদের লক্ষ্য শিক্ষার্থীদের শুধু পরীক্ষায় ভালো ফলাফল করানো নয়, বরং তাদের নৈতিক চরিত্রবান, বিজ্ঞানমনস্ক ও দেশপ্রেমিক নাগরিক হিসেবে গড়ে তোলা।”
                    </p>
                    <p>
                      “এই অফিশিয়াল ওয়েব পোর্টালের মাধ্যমে আমাদের বিদ্যালয়ের তথ্যাদি, নোটিশ বোর্ড, ম্যানেজিং কমিটির পরিচিতি এবং দেশ-বিদেশে অবস্থানরত প্রাক্তন শিক্ষার্থীদের একটি অভিন্ন নেটওয়ার্কে যুক্ত করা হয়েছে।”
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200 flex items-center justify-between text-xs">
                  <span className="text-stone-500">সদস্য সচিব, ম্যানেজিং কমিটি</span>
                  <button
                    type="button"
                    onClick={() => navigate('/leadership/hm-current')}
                    className="font-semibold text-[#0F2D3C] hover:underline inline-flex items-center gap-1"
                  >
                    প্রধান শিক্ষকের পূর্ণাঙ্গ প্রোফাইল পেজ দেখুন
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 bg-white border border-stone-200 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2D3C] pb-3 border-b border-stone-200">
                    ভেরিফায়েড প্রাতিষ্ঠানিক প্রোফাইল
                  </h2>
                  <dl className="mt-4 divide-y divide-stone-200 text-xs">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">প্রতিষ্ঠানের নাম:</dt>
                      <dd className="font-semibold text-stone-900 text-right">
                        বারুয়াখালী উচ্চ বিদ্যালয়
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4 font-mono-tabular">
                      <dt className="text-stone-500">EIIN ও MPO কোড:</dt>
                      <dd className="font-bold text-[#0F2D3C] text-right">
                        EIIN: 108286 · MPO: 2613121301
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">প্রতিষ্ঠাকাল:</dt>
                      <dd className="font-medium text-stone-900 text-right">
                        ১ জানুয়ারি, ১৯৯২ খ্রিস্টাব্দ
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">স্বীকৃতি ও MPO:</dt>
                      <dd className="text-stone-800 text-right">
                        ১৯৯৪ (MPO) · ১৯৯৫ (পূর্ণ মাধ্যমিক স্বীকৃতি)
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">রজত জয়ন্তী:</dt>
                      <dd className="text-[#065F46] font-semibold text-right">
                        ২০১৭ (২৫ বছর পূর্তি উদযাপন)
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">মোট জমির পরিমাণ:</dt>
                      <dd className="font-mono-tabular font-semibold text-stone-900 text-right">
                        ২.৮৮ একর (খেলার মাঠ ১০১ শতাংশ)
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-stone-500">শ্রেণি ও বিভাগ:</dt>
                      <dd className="text-stone-800 text-right">
                        ৬ষ্ঠ–১০ম শ্রেণি (বিজ্ঞান, ব্যবসায় ও মানবিক)
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Leadership Lineage with Links to Dedicated Profile Pages */}
            <div className="mt-12 pt-10 border-t border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#0F2D3C]">
                    ১৯৯২ থেকে বর্তমান পর্যন্ত দায়িত্ব পালনকারী প্রধান শিক্ষকগণ
                  </h2>
                  <p className="text-xs text-stone-600 mt-1">
                    যেকোনো প্রধান শিক্ষকের কার্ডে ক্লিক করে তাঁর ডেডিকেটেড প্রোফাইল ও অবদান দেখুন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      id: 'arch-hm',
                      title: '১৯৯২ থেকে দায়িত্ব পালনকারী প্রধান শিক্ষকগণের আর্কাইভ স্মারক পাতা',
                      caption:
                        'স্বপন কুমার ভৌমিক, সাহিদা বেগম, মো. হারুন অর রশিদ এবং এমএম হুমায়ুন কবীর।',
                      category: 'archive',
                      categoryLabel: 'রজত জয়ন্তী স্মারক',
                      year: '১৯৯২ – বর্তমান',
                      imageUrl: CAMPUS_IMAGES.headmastersArchivalPlaque,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-stone-300 text-stone-800 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  মূল আর্কাইভ স্মারক ছবি দেখুন
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {HEADMASTERS_LINEAGE.map((hm, idx) => (
                  <article
                    key={hm.id}
                    onClick={() => navigate(`/leadership/${hm.id}`)}
                    className="p-6 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono-tabular text-stone-500 pb-2.5 border-b border-stone-100">
                        <span>ক্রম ০{idx + 1}</span>
                        <span className={hm.isCurrent ? 'text-[#065F46] font-bold' : ''}>
                          {hm.isCurrent ? 'বর্তমান প্রধান শিক্ষক' : 'প্রাক্তন নেতৃত্ব'}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-3">
                        {hm.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#0F2D3C] mt-1">
                        {hm.role}
                      </p>
                      <p className="text-xs font-mono-tabular text-stone-500 mt-1">
                        {hm.tenure}
                      </p>
                      <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                        {hm.highlight}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                      <span>বিস্তারিত প্রোফাইল পেজ</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 9. Dedicated Managing Committee Page (/committee)
    if (currentPath === '/committee') {
      const filteredCommittee =
        committeeFilter === 'সকল সদস্য'
          ? MANAGING_COMMITTEE
          : MANAGING_COMMITTEE.filter((m) => m.category === committeeFilter);

      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
                  পরিচালনা পর্ষদ (Managing Committee Directory)
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
                  বারুয়াখালী উচ্চ বিদ্যালয় ম্যানেজিং কমিটি
                </h1>
                <p className="text-sm sm:text-base text-stone-600 mt-2.5 leading-relaxed">
                  যেকোনো সদস্যের কার্ডে ক্লিক করে তাঁর ডেডিকেটেড প্রোফাইল পেজ, কমিটিতে দায়িত্ব ও যোগাযোগের বিস্তারিত তথ্য দেখুন।
                </p>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
                {[
                  'সকল সদস্য',
                  'সভাপতি',
                  'সদস্য সচিব',
                  'শিক্ষক প্রতিনিধি',
                  'অভিভাবক সদস্য',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCommitteeFilter(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      committeeFilter === cat
                        ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                        : 'bg-white text-stone-700 border-stone-200 hover:text-stone-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCommittee.map((member, index) => (
                <article
                  key={member.id}
                  onClick={() => navigate(`/committee/${member.id}`)}
                  className="p-6 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tabular text-stone-500 pb-2.5 border-b border-stone-100">
                      <span className="text-[#065F46] font-semibold">
                        {member.category}
                      </span>
                      <span>{member.tenure}</span>
                    </div>

                    <h2 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-3">
                      ০{index + 1}. {member.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#0F2D3C] mt-1">
                      {member.designation}
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {member.qualificationOrProfession}
                    </p>
                    <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                    <span>বিস্তারিত প্রোফাইল ও দায়িত্ব দেখুন</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 10. Dedicated Alumni Directory Page (/alumni)
    if (currentPath === '/alumni') {
      return (
        <AlumniSection alumniList={alumniList} onNavigate={navigate} />
      );
    }

    // 11. Dedicated Donation Hub Page (/donate)
    if (currentPath === '/donate') {
      return (
        <DonationSection
          funds={funds}
          donors={donors}
          onAddDonation={handleAddDonation}
          onNavigate={navigate}
        />
      );
    }

    // 12. Dedicated Academics, Faculty & Campus Gallery Page (/academics)
    if (currentPath === '/academics') {
      const filteredGallery =
        galleryTab === 'all'
          ? CAMPUS_GALLERY
          : CAMPUS_GALLERY.filter((g) => g.category === galleryTab);

      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Academic Streams & Infrastructure */}
            <div>
              <div className="max-w-2xl pb-6 border-b border-stone-200">
                <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
                  একাডেমিক বিভাগ, শিক্ষক ও ক্যাম্পাস (Academics & Faculty)
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
                  শ্রেণি কার্যক্রম, ৩টি বিভাগ ও সম্মানিত শিক্ষকমণ্ডলী
                </h1>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-6 bg-white border border-stone-200">
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    ৯ম – ১০ম শ্রেণি · শাখা ০১
                  </div>
                  <h2 className="text-lg font-bold text-stone-900 mt-1">
                    বিজ্ঞান বিভাগ (Science)
                  </h2>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিত বিষয়ে তাত্ত্বিক ও আধুনিক বিজ্ঞানাগারে ব্যবহারিক পাঠদান।
                  </p>
                </div>

                <div className="p-6 bg-white border border-stone-200">
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    ৯ম – ১০ম শ্রেণি · শাখা ০২
                  </div>
                  <h2 className="text-lg font-bold text-stone-900 mt-1">
                    ব্যবসায় শিক্ষা বিভাগ (Business Studies)
                  </h2>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    হিসাববিজ্ঞান, ফিন্যান্স ও ব্যাংকিং এবং ব্যবসায় উদ্যোগ বিষয়ে আধুনিক বাণিজ্য ও ব্যাংকিংমুখী শিক্ষা।
                  </p>
                </div>

                <div className="p-6 bg-white border border-stone-200">
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    ৯ম – ১০ম শ্রেণি · শাখা ০৩
                  </div>
                  <h2 className="text-lg font-bold text-stone-900 mt-1">
                    মানবিক বিভাগ (Humanities)
                  </h2>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    ইতিহাস ও বিশ্বসভ্যতা, ভূগোল ও পরিবেশ, পৌরনীতি ও নাগরিকতা এবং অর্থনীতি পাঠদান।
                  </p>
                </div>
              </div>
            </div>

            {/* Faculty Directory with Links to Dedicated Faculty Profile Pages */}
            <div>
              <div className="flex items-end justify-between pb-4 border-b border-stone-200">
                <div>
                  <h2 className="text-2xl font-bold text-[#0F2D3C]">
                    সম্মানিত শিক্ষকমণ্ডলী (Faculty Directory)
                  </h2>
                  <p className="text-xs text-stone-600 mt-1">
                    যেকোনো শিক্ষকের কার্ডে ক্লিক করে তাঁর ডেডিকেটেড প্রোফাইল পেজ দেখুন।
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {FACULTY_HIGHLIGHTS.map((teacher) => (
                  <article
                    key={teacher.id}
                    onClick={() => navigate(`/faculty/${teacher.id}`)}
                    className="p-5 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="text-xs text-[#065F46] font-medium">
                        {teacher.designation} · {teacher.qualification}
                      </div>
                      <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-1">
                        {teacher.name}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1">
                        বিষয়: {teacher.subject}
                      </p>
                      <p className="text-xs text-stone-500 mt-2">
                        {teacher.classesTaught}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                      <span>শিক্ষক প্রোফাইল পেজ দেখুন</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Authentic Campus Photo Gallery */}
            <div>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                  <h2 className="text-2xl font-bold text-[#0F2D3C]">
                    প্রামাণ্য ক্যাম্পাস ফটো গ্যালারি
                  </h2>
                  <p className="text-xs text-stone-600 mt-1">
                    বিদ্যালয়ের ভবন, মাঠ, বই উৎসব ও সহশিক্ষা কার্যক্রমের বাস্তব আলোকচিত্র।
                  </p>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {[
                    { id: 'all', label: 'সকল ছবি (১০)' },
                    { id: 'campus', label: 'ক্যাম্পাস ও ভবন' },
                    { id: 'academic', label: 'শ্রেণিকক্ষ' },
                    { id: 'events', label: 'বই উৎসব' },
                    { id: 'archive', label: 'শহীদ মিনার ও আর্কাইভ' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setGalleryTab(
                          tab.id as
                            | 'all'
                            | 'campus'
                            | 'academic'
                            | 'events'
                            | 'archive'
                        )
                      }
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        galleryTab === tab.id
                          ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                          : 'bg-white text-stone-700 border-stone-200 hover:text-stone-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGallery.map((photo) => (
                  <article
                    key={photo.id}
                    className="bg-white border border-stone-200 group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      className="relative w-full h-52 bg-stone-200 overflow-hidden block text-left"
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute bottom-2.5 right-2.5 bg-stone-950/80 text-white px-2.5 py-1 text-xs inline-flex items-center gap-1">
                        <ZoomIn className="w-3.5 h-3.5" />
                        বড় করে দেখুন
                      </div>
                    </button>
                    <div className="p-4">
                      <div className="text-xs text-stone-500 font-mono-tabular">
                        {photo.categoryLabel}
                      </div>
                      <h3 className="text-sm font-bold text-stone-900 mt-1">
                        {photo.title}
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 13. Dedicated Notices Page (/notices)
    if (currentPath === '/notices') {
      const filteredNotices =
        noticeTab === 'all'
          ? INITIAL_NOTICES
          : INITIAL_NOTICES.filter((n) => n.category === noticeTab);

      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-stone-200">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
                  কেন্দ্রীয় নোটিশ বোর্ড (Official Notice Board)
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
                  সকল প্রাতিষ্ঠানিক বিজ্ঞপ্তি ও আর্কাইভ
                </h1>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: 'all', label: 'সকল নোটিশ' },
                  { id: 'general', label: 'সাধারণ ও ভর্তি' },
                  { id: 'exam', label: 'পরীক্ষার রুটিন' },
                  { id: 'alumni', label: 'অ্যালামনাই ও তহবিল' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setNoticeTab(
                        tab.id as 'all' | 'general' | 'exam' | 'alumni'
                      )
                    }
                    className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      noticeTab === tab.id
                        ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                        : 'bg-white text-stone-600 border-stone-200 hover:text-stone-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {filteredNotices.map((notice) => (
                <article
                  key={notice.id}
                  onClick={() => navigate(`/notices/${notice.id}`)}
                  className="p-6 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 font-mono-tabular pb-2.5 border-b border-stone-100">
                    <span>
                      {notice.categoryLabel} · স্মারক: {notice.refNo}
                    </span>
                    <span>তারিখ: {notice.date}</span>
                  </div>

                  <h2 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-3">
                    {notice.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
                    {notice.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-stone-500">{notice.signatory}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2D3C]">
                      <FileText className="w-3.5 h-3.5" />
                      নোটিশের বিস্তারিত পেজ ও প্রিন্ট কপি
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 14. Dedicated Contact Page (/contact)
    if (currentPath === '/contact') {
      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl pb-8 border-b border-stone-200">
              <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
                যোগাযোগ ও অবস্থান (Contact & Google Map)
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
                বিদ্যালয় দপ্তরে যোগাযোগ ও ম্যাপ লোকেশন
              </h1>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="p-6 bg-white border border-stone-200 space-y-3 text-xs">
                  <h2 className="text-base font-bold text-[#0F2D3C] pb-2 border-b border-stone-200">
                    প্রধান ক্যাম্পাস ও দাপ্তরিক ঠিকানা
                  </h2>
                  <div>
                    <span className="text-stone-500 block">ঠিকানা:</span>
                    <span className="text-sm font-semibold text-stone-900">
                      {SCHOOL_IDENTITY.locationBn}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-stone-500 block">ইমেইল:</span>
                      <span className="font-mono-tabular text-stone-800">
                        {SCHOOL_IDENTITY.email}
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-500 block">দাপ্তরিক সময়সূচি:</span>
                      <span className="text-stone-800">
                        {SCHOOL_IDENTITY.officeHoursBn}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-h-[300px] bg-stone-200 border border-stone-200 overflow-hidden">
                  <iframe
                    title="বারুয়াখালী উচ্চ বিদ্যালয় গুগল ম্যাপ"
                    src="https://www.google.com/maps?q=Baruakhali+High+School,+Nawabganj,+Dhaka,+Bangladesh&output=embed"
                    className="w-full h-full min-h-[300px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 bg-white border border-stone-200">
                <h2 className="text-lg font-bold text-[#0F2D3C] pb-3 border-b border-stone-200">
                  দপ্তরে সরাসরি বার্তা পাঠান
                </h2>

                {contactSubmitted ? (
                  <div className="mt-6 p-6 bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <Check className="w-4 h-4 text-emerald-700" />
                      আপনার বার্তাটি সফলভাবে বিদ্যালয় দপ্তরে প্রেরিত হয়েছে।
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          আপনার নাম *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="পূর্ণ নাম লিখুন"
                          className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          মোবাইল নম্বর *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+880 1XXX-XXXXXX"
                          className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        বিষয়
                      </label>
                      <select
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                      >
                        <option value="ভর্তি ও একাডেমিক তথ্য">
                          ভর্তি ও একাডেমিক তথ্য
                        </option>
                        <option value="প্রাক্তন শিক্ষার্থী নিবন্ধন">
                          প্রাক্তন শিক্ষার্থী নিবন্ধন ও পুনর্মিলনী
                        </option>
                        <option value="উন্নয়ন ও বৃত্তি তহবিল">
                          উন্নয়ন ও বৃত্তি তহবিলে অনুদান
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        বিস্তারিত বার্তা *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="আপনার বার্তা লিখুন..."
                        className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      বার্তা পাঠান
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 15. Dedicated Proposal & Work Plan Page (/proposal)
    if (currentPath === '/proposal') {
      return (
        <div className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
              <div>
                <div className="text-xs font-mono-tabular text-[#065F46]">
                  Prepared by: Sajidur Rahman · তারিখ: ৮ ডিসেম্বর, ২০২৬
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2D3C] mt-1">
                  প্রধান শিক্ষক ও ম্যানেজিং কমিটির নিকট উপস্থাপনের জন্য ওয়েবসাইট প্রস্তাবনা ও কর্মপরিকল্পনা
                </h1>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" />
                প্রস্তাবনা প্রিন্ট করুন
              </button>
            </div>

            <div className="p-6 bg-white border border-stone-200 text-sm text-stone-700 leading-relaxed">
              <h2 className="text-base font-bold text-[#0F2D3C] mb-2">
                ০১. সারসংক্ষেপ (Executive Summary)
              </h2>
              <p>
                বারুয়াখালী উচ্চ বিদ্যালয় (EIIN: 108286) ১৯৯২ সাল থেকে শিক্ষা বিস্তারে গৌরবোজ্জ্বল ভূমিকা পালন করে আসছে। এই উদ্যোগের লক্ষ্য কোনো জটিল ইআরপি (ERP) তৈরি করা নয়—যা শিক্ষকদের দৈনন্দিন কাজের চাপ বাড়াবে; বরং একটি দ্রুতগতির, পরিচ্ছন্ন ও তথ্যসমৃদ্ধ পাবলিক ইনফরমেশন পোর্টাল, ম্যানেজিং কমিটি পরিচিতি, প্রাক্তন শিক্ষার্থী ডিরেক্টরি (Alumni Hub) এবং স্বচ্ছ অনলাইন অনুদান প্ল্যাটফর্ম বাস্তবায়ন করা।
              </p>
            </div>

            <div className="p-6 bg-white border border-stone-200">
              <h2 className="text-base font-bold text-[#0F2D3C] mb-4">
                ০২. বাস্তবায়ন প্রক্রিয়া ও ৫ সপ্তাহের কর্মপরিকল্পনা (Work Plan)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-4 bg-[#FBF9F5] border border-stone-200">
                  <div className="font-mono-tabular font-bold text-[#0F2D3C]">
                    Phase 01 · সপ্তাহ ১
                  </div>
                  <div className="font-bold text-stone-900 mt-1">
                    লাইভ প্রোটোটাইপ প্রদর্শন
                  </div>
                  <p className="text-stone-600 mt-1">
                    প্রধান শিক্ষক ও কমিটির সামনে এই মাল্টি-পেজ ওয়েবসাইট প্রদর্শন ও প্রাথমিক অনুমোদন গ্রহণ।
                  </p>
                </div>
                <div className="p-4 bg-[#FBF9F5] border border-stone-200">
                  <div className="font-mono-tabular font-bold text-[#0F2D3C]">
                    Phase 02 · সপ্তাহ ২
                  </div>
                  <div className="font-bold text-stone-900 mt-1">
                    তথ্য ও ছবি সংগ্রহ
                  </div>
                  <p className="text-stone-600 mt-1">
                    কমিটির সদস্যদের ছবি ও তালিকা, শিক্ষক তালিকা ও অফিশিয়াল ব্যাংকিং হিসাব সংগ্রহ।
                  </p>
                </div>
                <div className="p-4 bg-[#FBF9F5] border border-stone-200">
                  <div className="font-mono-tabular font-bold text-[#0F2D3C]">
                    Phase 03 · সপ্তাহ ৩–৪
                  </div>
                  <div className="font-bold text-stone-900 mt-1">
                    চূড়ান্ত কনটেন্ট সংযোজন
                  </div>
                  <p className="text-stone-600 mt-1">
                    সকল ভেরিফায়েড প্রোফাইল ও অ্যালামনাই ডাটাবেস সংযুক্ত করে চূড়ান্ত সংস্করণ প্রস্তুত।
                  </p>
                </div>
                <div className="p-4 bg-[#FBF9F5] border border-stone-200">
                  <div className="font-mono-tabular font-bold text-[#065F46]">
                    Phase 04 · সপ্তাহ ৫
                  </div>
                  <div className="font-bold text-stone-900 mt-1">
                    ডোমেইন সংযোগ ও লঞ্চ
                  </div>
                  <p className="text-stone-600 mt-1">
                    baruakhalihighschool.edu.bd ডোমেইনে কানেক্ট করা ও আনুষ্ঠানিকভাবে উদ্বোধন।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // =========================================================================
    // DEFAULT ROUTE (/): CLEAN, MINIMAL, EASY-TO-UNDERSTAND HOME PAGE
    // =========================================================================
    return (
      <div>
        {/* Minimal Hero Section */}
        <section className="py-10 sm:py-14 border-b border-stone-200 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono-tabular text-[#065F46] mb-3">
                    স্থাপিত: ১ জানুয়ারি, ১৯৯২ · EIIN: {SCHOOL_IDENTITY.eiin} · নবাবগঞ্জ, ঢাকা
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0F2D3C] leading-[1.2]">
                    শিক্ষাই শক্তি, শিক্ষাই প্রগতি — বারুয়াখালী উচ্চ বিদ্যালয়
                  </h1>
                  <p className="text-base text-stone-600 mt-4 leading-relaxed">
                    তিন দশকের ঐতিহ্য ও আধুনিক শিক্ষাদানের সমন্বয়ে আলোকিত ভবিষ্যৎ গড়ার অঙ্গীকার। বিদ্যালয়ের অফিশিয়াল তথ্য, ম্যানেজিং কমিটি, প্রাক্তন শিক্ষার্থী ডিরেক্টরি ও উন্নয়ন তহবিলের সমন্বিত প্ল্যাটফর্ম।
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/alumni')}
                    className="px-5 py-3 text-sm font-medium bg-[#0F2D3C] text-white hover:bg-[#163d50] transition-colors whitespace-nowrap shrink-0"
                  >
                    প্রাক্তন শিক্ষার্থী ডিরেক্টরি
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/donate')}
                    className="px-5 py-3 text-sm font-medium bg-white border border-stone-300 text-stone-900 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    স্কুল ফান্ডে অনুদান দিন
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/committee')}
                    className="px-4 py-3 text-xs font-semibold text-[#065F46] hover:underline whitespace-nowrap shrink-0"
                  >
                    ম্যানেজিং কমিটি দেখুন →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white border border-stone-200 p-3 flex flex-col justify-between">
                <div className="relative flex-1 min-h-[280px] sm:min-h-[330px] bg-stone-200 overflow-hidden">
                  <img
                    src={CAMPUS_IMAGES.mainThreeStoryBuilding}
                    alt="বারুয়াখালী উচ্চ বিদ্যালয়ের প্রধান একাডেমিক ভবন ও সবুজ প্রাঙ্গণ"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                    <div className="text-sm font-bold">
                      প্রধান তিনতলা একাডেমিক ভবন ও সবুজ প্রাঙ্গণ
                    </div>
                    <div className="text-xs text-stone-200 mt-0.5">
                      ডাকঘর: হাট বারুয়াখালী, উপজেলা: নবাবগঞ্জ, জেলা: ঢাকা
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal 4-Column Stat Counter Strip */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-white divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
              <div className="p-4 sm:p-5">
                <div className="text-xs text-stone-500">প্রতিষ্ঠাকাল</div>
                <div className="text-xl font-bold text-[#0F2D3C] font-mono-tabular mt-0.5">
                  ১ জানুয়ারি, ১৯৯২
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="text-xs text-stone-500">ক্যাম্পাস আয়তন</div>
                <div className="text-xl font-bold text-[#0F2D3C] font-mono-tabular mt-0.5">
                  ২.৮৮ একর (২৮৮ শতাংশ)
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="text-xs text-stone-500">প্রাক্তন শিক্ষার্থী</div>
                <div className="text-xl font-bold text-[#065F46] font-mono-tabular mt-0.5">
                  ২,৫০০+ অ্যালামনাই
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="text-xs text-stone-500">শ্রেণি ও বিভাগ</div>
                <div className="text-xl font-bold text-[#0F2D3C] font-mono-tabular mt-0.5">
                  ৬ষ্ঠ – ১০ম শ্রেণি (৩ বিভাগ)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean Minimal Portal Directory: 4 Dedicated Page Gateways */}
        <section className="py-12 sm:py-16 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between pb-6 border-b border-stone-200">
              <div>
                <h2 className="text-2xl font-bold text-[#0F2D3C]">
                  ওয়েব পোর্টালের মূল বিভাগসমূহ (Dedicated Pages)
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  যেকোনো বিভাগে ক্লিক করে তার ডেডিকেটেড পেজে প্রবেশ করুন।
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="p-6 bg-[#FBF9F5] border border-stone-200 hover:border-[#0F2D3C] transition-colors text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    পেজ ০১ · পরিচিতি
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-2">
                    বিদ্যালয়ের ইতিহাস ও প্রধান শিক্ষকগণ
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    ১৯৯২ সাল থেকে বিদ্যালয়ের ইতিহাস, বর্তমান প্রধান শিক্ষক মো. হারুন অর রশিদের বাণী ও পূর্বতন প্রধান শিক্ষকগণের ডেডিকেটেড প্রোফাইল।
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                  <span>পরিচিতি পেজে যান</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('/committee')}
                className="p-6 bg-[#FBF9F5] border border-stone-200 hover:border-[#0F2D3C] transition-colors text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    পেজ ০২ · পরিচালনা পর্ষদ
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-2">
                    ম্যানেজিং কমিটি ডিরেক্টরি
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    সভাপতি, সদস্য সচিব, শিক্ষক প্রতিনিধি ও অভিভাবক সদস্যদের তালিকা এবং প্রত্যেকের আলাদা বিস্তারিত প্রোফাইল পেজ।
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                  <span>ম্যানেজিং কমিটি পেজে যান</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('/alumni')}
                className="p-6 bg-[#FBF9F5] border border-stone-200 hover:border-[#0F2D3C] transition-colors text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    পেজ ০৩ · প্রাক্তন শিক্ষার্থী
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-2">
                    অ্যালামনাই ডিরেক্টরি ও নিবন্ধন
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    দেশ ও প্রবাসের প্রাক্তন শিক্ষার্থীদের সার্চ ডিরেক্টরি, প্রত্যেকের ডেডিকেটেড প্রোফাইল পেজ ও নতুন সদস্য নিবন্ধন ফরম।
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-semibold text-[#0F2D3C]">
                  <span>প্রাক্তন শিক্ষার্থী পেজে যান</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('/donate')}
                className="p-6 bg-[#FBF9F5] border border-stone-200 hover:border-[#0F2D3C] transition-colors text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="text-xs font-mono-tabular text-[#065F46]">
                    পেজ ০৪ · উন্নয়ন ও বৃত্তি
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#0F2D3C] mt-2">
                    স্বচ্ছ অনুদান ও বৃত্তি তহবিল
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    ৪টি উন্নয়ন ও শিক্ষাবৃত্তি ফান্ড, অফিশিয়াল ব্যাংক ও বিকাশ/নগদ হিসাব, দাতা সম্মাননা প্রাচীর ও ডিজিটাল রসিদ পেজ।
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-semibold text-[#065F46]">
                  <span>অনুদান তহবিল পেজে যান</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Clean Two-Column Preview: Headmaster Message Preview + Latest Notices Preview */}
        <section className="py-12 sm:py-16 bg-[#FBF9F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Headmaster Preview Card */}
            <div className="lg:col-span-5 p-6 bg-white border border-stone-200">
              <div className="flex items-center gap-4 pb-4 border-b border-stone-200">
                <div className="w-16 h-20 shrink-0 border border-stone-300 bg-stone-200 overflow-hidden">
                  <img
                    src={CAMPUS_IMAGES.headmastersArchivalPlaque}
                    alt="মো. হারুন অর রশিদ"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: '25% 74%',
                      transform: 'scale(2.2)',
                      transformOrigin: '25% 78%',
                    }}
                  />
                </div>
                <div>
                  <div className="text-xs text-[#065F46] font-semibold">
                    প্রধান শিক্ষকের শুভেচ্ছা বাণী
                  </div>
                  <h2 className="text-lg font-bold text-[#0F2D3C]">
                    মো. হারুন অর রশিদ (বিএ, বিএড)
                  </h2>
                  <p className="text-xs text-stone-500">
                    প্রধান শিক্ষক (২৮ এপ্রিল, ২০২৪ – বর্তমান)
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-700 mt-4 leading-relaxed">
                “১৯৯২ সালের ১ জানুয়ারি প্রতিষ্ঠিত বারুয়াখালী উচ্চ বিদ্যালয় এই অঞ্চলের শিক্ষা বিস্তারে আলোকবর্তিকা হিসেবে কাজ করছে। প্রাক্তন শিক্ষার্থী ও শুভাকাঙ্ক্ষীদের সম্মিলিত অংশগ্রহণে আমাদের বিদ্যালয় আরও সমৃদ্ধ হবে।”
              </p>

              <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => navigate('/leadership/hm-current')}
                  className="font-semibold text-[#0F2D3C] hover:underline"
                >
                  প্রধান শিক্ষকের প্রোফাইল পেজ →
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="text-stone-600 hover:text-stone-900"
                >
                  সকল প্রধান শিক্ষকের তালিকা
                </button>
              </div>
            </div>

            {/* Latest Notices Preview */}
            <div className="lg:col-span-7 p-6 bg-white border border-stone-200">
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <h2 className="text-lg font-bold text-[#0F2D3C]">
                  সাম্প্রতিক নোটিশ ও বিজ্ঞপ্তি
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/notices')}
                  className="text-xs font-semibold text-[#065F46] hover:underline"
                >
                  সকল নোটিশ পেজে দেখুন →
                </button>
              </div>

              <div className="mt-3 divide-y divide-stone-200">
                {INITIAL_NOTICES.slice(0, 3).map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => navigate(`/notices/${notice.id}`)}
                    className="w-full py-3.5 text-left flex items-center justify-between gap-4 hover:bg-stone-50 px-2 transition-colors"
                  >
                    <div>
                      <div className="text-xs text-stone-500 font-mono-tabular">
                        {notice.date} · {notice.categoryLabel}
                      </div>
                      <div className="text-sm font-bold text-stone-900 mt-0.5">
                        {notice.title}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-stone-900">
      {/* Strict 3-Zone Top Bar Contract (Dedicated Multi-Page Links, Zero Hashtags) */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-4">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xl font-bold tracking-tight text-[#0F2D3C] whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            বারুয়াখালী উচ্চ বিদ্যালয়
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700">
            <button
              type="button"
              onClick={() => navigate('/about')}
              className={`hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNavActive('/about') || isNavActive('/leadership')
                  ? 'text-[#0F2D3C] font-bold underline underline-offset-8'
                  : ''
              }`}
            >
              পরিচিতি ও ইতিহাস
            </button>
            <button
              type="button"
              onClick={() => navigate('/committee')}
              className={`hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNavActive('/committee')
                  ? 'text-[#0F2D3C] font-bold underline underline-offset-8'
                  : ''
              }`}
            >
              ম্যানেজিং কমিটি
            </button>
            <button
              type="button"
              onClick={() => navigate('/alumni')}
              className={`hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNavActive('/alumni')
                  ? 'text-[#0F2D3C] font-bold underline underline-offset-8'
                  : ''
              }`}
            >
              প্রাক্তন শিক্ষার্থী
            </button>
            <button
              type="button"
              onClick={() => navigate('/academics')}
              className={`hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNavActive('/academics') || isNavActive('/faculty')
                  ? 'text-[#0F2D3C] font-bold underline underline-offset-8'
                  : ''
              }`}
            >
              একাডেমিক ও গ্যালারি
            </button>
            <button
              type="button"
              onClick={() => navigate('/notices')}
              className={`hover:text-[#0F2D3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNavActive('/notices')
                  ? 'text-[#0F2D3C] font-bold underline underline-offset-8'
                  : ''
              }`}
            >
              নোটিশ বোর্ড
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/donate')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#065F46] hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              অনুদান তহবিল
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-stone-700 hover:text-stone-950 border border-stone-300"
              aria-label="মেনু খুলুন"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#FBF9F5] px-4 py-4 space-y-2 text-sm font-medium text-stone-800">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              হোম পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              পরিচিতি ও ইতিহাস পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/committee')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              ম্যানেজিং কমিটি পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/alumni')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              প্রাক্তন শিক্ষার্থী ডিরেক্টরি পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/academics')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              একাডেমিক, শিক্ষক ও গ্যালারি পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/notices')}
              className="block w-full text-left py-2 border-b border-stone-200/70"
            >
              নোটিশ বোর্ড পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/donate')}
              className="block w-full text-left py-2 border-b border-stone-200/70 text-[#065F46] font-bold"
            >
              অনুদান ও বৃত্তি তহবিল পেজ
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="block w-full text-left py-2"
            >
              যোগাযোগ ও ম্যাপ পেজ
            </button>
          </div>
        )}
      </header>

      {/* Active Page View */}
      <main className="flex-1">{renderPageContent()}</main>

      {/* Clean Minimal Footer with Dedicated Page Links */}
      <footer className="bg-[#0F2D3C] text-stone-300 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-800">
            <div className="md:col-span-5">
              <div className="text-lg font-bold text-white">
                {SCHOOL_IDENTITY.nameBn} ({SCHOOL_IDENTITY.nameEn})
              </div>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                {SCHOOL_IDENTITY.locationBn}
              </p>
              <div className="mt-2 text-xs font-mono-tabular text-stone-400">
                EIIN: {SCHOOL_IDENTITY.eiin} · MPO কোড: {SCHOOL_IDENTITY.mpoCode} · স্থাপিত: ১৯৯২
              </div>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="text-left hover:text-white transition-colors"
              >
                পরিচিতি ও ইতিহাস পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/committee')}
                className="text-left hover:text-white transition-colors"
              >
                ম্যানেজিং কমিটি পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/alumni')}
                className="text-left hover:text-white transition-colors"
              >
                প্রাক্তন শিক্ষার্থী পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/donate')}
                className="text-left hover:text-white transition-colors"
              >
                অনুদান ও বৃত্তি পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/academics')}
                className="text-left hover:text-white transition-colors"
              >
                একাডেমিক ও গ্যালারি পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="text-left hover:text-white transition-colors"
              >
                যোগাযোগ ও ম্যাপ পেজ
              </button>
              <button
                type="button"
                onClick={() => navigate('/proposal')}
                className="col-span-2 text-left text-emerald-300 hover:text-white transition-colors mt-1"
              >
                কমিটি উপস্থাপনা প্রস্তাবনা ও ওয়ার্ক প্ল্যান পেজ →
              </button>
            </div>

            <div className="md:col-span-3 text-xs space-y-1">
              <div className="font-bold text-white mb-1">
                রিসার্চ ও কারিগরি প্রস্তুতি
              </div>
              <p className="text-stone-300">Prepared by: Sajidur Rahman</p>
              <p className="font-mono-tabular text-stone-400">
                +8801868061206 · devprosajid.web.app
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <div>
              © ২০২৬ {SCHOOL_IDENTITY.nameBn} (EIIN: {SCHOOL_IDENTITY.eiin})। সর্বস্বত্ব সংরক্ষিত।
            </div>
            <div>হাট বারুয়াখালী, নবাবগঞ্জ, ঢাকা - ১৩২০।</div>
          </div>
        </div>
      </footer>

      <GalleryLightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
}
