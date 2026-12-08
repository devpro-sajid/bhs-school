import React, { useState } from 'react';
import { Copy, Check, Receipt, ShieldCheck, ArrowUpRight } from 'lucide-react';
import {
  DonationFund,
  DonorRecord,
  OFFICIAL_PAYMENT_CHANNELS,
} from '../data/schoolData';

interface DonationSectionProps {
  funds: DonationFund[];
  donors: DonorRecord[];
  onAddDonation: (newDonor: DonorRecord) => void;
  onNavigate: (path: string) => void;
}

const PRESET_AMOUNTS = [1000, 5000, 10000, 25000, 50000, 100000];

export const DonationSection: React.FC<DonationSectionProps> = ({
  funds,
  donors,
  onAddDonation,
  onNavigate,
}) => {
  const [selectedFundId, setSelectedFundId] = useState<string>(
    funds[0]?.id || 'fund-infra'
  );
  const [donorName, setDonorName] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState<number>(5000);
  const [paymentMethod, setPaymentMethod] = useState('বিকাশ (bKash)');
  const [trxId, setTrxId] = useState('');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const totalRaisedAllFunds = funds.reduce((sum, f) => sum + f.raisedAmount, 0);
  const totalTargetAllFunds = funds.reduce((sum, f) => sum + f.targetAmount, 0);
  const totalDonorsCount = funds.reduce((sum, f) => sum + f.donorCount, 0);

  const handleCopyNumber = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedAccount(key);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  const handleSubmitDonation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !trxId.trim() || amount <= 0) return;

    const selectedFundObj =
      funds.find((f) => f.id === selectedFundId) || funds[0];

    const tier: DonorRecord['tier'] =
      amount >= 50000
        ? 'স্বর্ণ দাতা (Gold Patron)'
        : amount >= 20000
        ? 'রৌপ্য দাতা (Silver Patron)'
        : 'সম্মানিত দাতা (Contributor)';

    const newId = `dn-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: DonorRecord = {
      id: newId,
      name: donorName.trim(),
      affiliation: affiliation.trim() || 'প্রাক্তন শিক্ষার্থী / শুভাকাঙ্ক্ষী',
      fundId: selectedFundObj.id,
      fundName: selectedFundObj.title,
      amount: Number(amount),
      tier,
      date: '০৮ ডিসেম্বর, ২০২৬',
      paymentMethod,
      trxId: trxId.trim().toUpperCase(),
      message: message.trim() || undefined,
      isAnonymous,
    };

    onAddDonation(newRecord);
    onNavigate(`/donate/receipt/${newId}`);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#065F46] font-mono-tabular mb-2">
              স্বচ্ছ অনুদান ও বৃত্তি তহবিল (Transparent School Fund)
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2D3C]">
              বিদ্যালয় উন্নয়ন ও মেধাবী শিক্ষার্থী বৃত্তি তহবিল
            </h1>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5 leading-relaxed">
              যেকোনো একটি তহবিল নির্বাচন করে বিদ্যালয়ের অফিশিয়াল ব্যাংক বা বিকাশ/নগদ নম্বরে অনুদান পাঠান এবং তাৎক্ষণিক ডিজিটাল রসিদ গ্রহণ করুন।
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 shrink-0">
            <div className="text-xs text-stone-500">সর্বমোট সংগৃহীত তহবিল</div>
            <div className="text-2xl font-bold text-[#065F46] font-mono-tabular mt-0.5">
              ৳ {totalRaisedAllFunds.toLocaleString('bn-BD')}{' '}
              <span className="text-xs font-normal text-stone-500">
                / ৳ {totalTargetAllFunds.toLocaleString('bn-BD')}
              </span>
            </div>
            <div className="text-xs text-stone-500 mt-0.5 font-mono-tabular">
              মোট দাতা: {totalDonorsCount} জন
            </div>
          </div>
        </div>

        {/* 4 Clean Fund Selection Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {funds.map((fund, idx) => {
            const isSelected = fund.id === selectedFundId;
            const progressPct = Math.min(
              100,
              Math.round((fund.raisedAmount / fund.targetAmount) * 100)
            );

            return (
              <button
                key={fund.id}
                type="button"
                onClick={() => setSelectedFundId(fund.id)}
                className={`text-left p-5 border transition-colors flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                    : 'bg-white text-stone-900 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div>
                  <div
                    className={`text-xs font-mono-tabular pb-2 border-b ${
                      isSelected
                        ? 'text-stone-300 border-stone-700'
                        : 'text-stone-500 border-stone-100'
                    }`}
                  >
                    তহবিল খাত ০{idx + 1} · {fund.donorCount} জন দাতা
                  </div>
                  <h2 className="text-base font-bold mt-3 leading-snug">
                    {fund.title}
                  </h2>
                  <p
                    className={`text-xs mt-2 leading-relaxed ${
                      isSelected ? 'text-stone-200' : 'text-stone-600'
                    }`}
                  >
                    {fund.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-current/15 w-full">
                  <div className="flex items-baseline justify-between text-xs font-mono-tabular mb-1.5">
                    <span>৳ {fund.raisedAmount.toLocaleString('bn-BD')}</span>
                    <span>{progressPct}%</span>
                  </div>
                  <div
                    className={`w-full h-1.5 overflow-hidden ${
                      isSelected ? 'bg-stone-700' : 'bg-stone-200'
                    }`}
                  >
                    <div
                      className={`h-full ${
                        isSelected ? 'bg-emerald-400' : 'bg-[#065F46]'
                      }`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Two-Column Split: Payment Accounts + Simple Submission Form */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Bank & MFS Accounts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 bg-white border border-stone-200">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <h2 className="text-base font-bold text-[#0F2D3C]">
                  অফিশিয়াল ব্যাংক হিসাবের বিবরণ
                </h2>
                <ShieldCheck className="w-5 h-5 text-[#065F46]" />
              </div>

              <dl className="mt-4 space-y-3 text-xs">
                <div>
                  <dt className="text-stone-500">হিসাবের নাম:</dt>
                  <dd className="font-semibold text-stone-900 mt-0.5">
                    {OFFICIAL_PAYMENT_CHANNELS.bankAccount.accountName}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone-500">ব্যাংক ও শাখা:</dt>
                  <dd className="text-stone-800 mt-0.5">
                    {OFFICIAL_PAYMENT_CHANNELS.bankAccount.bankName} ·{' '}
                    {OFFICIAL_PAYMENT_CHANNELS.bankAccount.branchName}
                  </dd>
                </div>
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <dt className="text-stone-500">হিসাব নম্বর:</dt>
                    <dd className="text-sm font-bold text-[#0F2D3C] font-mono-tabular mt-0.5">
                      {OFFICIAL_PAYMENT_CHANNELS.bankAccount.accountNumber}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyNumber('01234000108286', 'bank-acc')
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedAccount === 'bank-acc' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedAccount === 'bank-acc' ? 'কপি হয়েছে' : 'কপি'}
                  </button>
                </div>
              </dl>
            </div>

            <div className="p-6 bg-white border border-stone-200 space-y-3">
              <h2 className="text-base font-bold text-[#0F2D3C] pb-2 border-b border-stone-200">
                বিকাশ ও নগদ অফিশিয়াল নম্বর
              </h2>
              {OFFICIAL_PAYMENT_CHANNELS.mobileBanking.map((mfs, i) => (
                <div
                  key={i}
                  className="p-3 bg-[#FBF9F5] border border-stone-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold text-stone-900">
                      {mfs.provider}
                    </div>
                    <div className="text-sm font-bold text-[#065F46] font-mono-tabular mt-0.5">
                      {mfs.number}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyNumber(mfs.number, `mfs-${i}`)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedAccount === `mfs-${i}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedAccount === `mfs-${i}` ? 'কপি হয়েছে' : 'কপি'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Simple Donation Confirmation Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-white border border-stone-200">
            <h2 className="text-lg font-bold text-[#0F2D3C] pb-3 border-b border-stone-200">
              অনুদান নিশ্চিতকরণ ও রসিদ ফরম
            </h2>

            <form onSubmit={handleSubmitDonation} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  তহবিল খাত নির্বাচন করুন *
                </label>
                <select
                  value={selectedFundId}
                  onChange={(e) => setSelectedFundId(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 font-medium text-[#0F2D3C] focus:border-[#0F2D3C] focus:outline-none"
                >
                  {funds.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  অনুদানের পরিমাণ (BDT টাকা) *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-2">
                  {PRESET_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset)}
                      className={`py-1.5 px-2 text-xs font-mono-tabular font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        amount === preset
                          ? 'bg-[#0F2D3C] text-white border-[#0F2D3C]'
                          : 'bg-[#FBF9F5] text-stone-800 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      ৳ {preset.toLocaleString('bn-BD')}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={100}
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    দাতার নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="পূর্ণ নাম লিখুন"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    এসএসসি ব্যাচ বা পরিচিতি *
                  </label>
                  <input
                    type="text"
                    required
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    placeholder="যেমন: এসএসসি ব্যাচ ২০০৩"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    পেমেন্ট মাধ্যম *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                  >
                    <option value="বিকাশ (bKash)">বিকাশ (bKash)</option>
                    <option value="নগদ (Nagad)">নগদ (Nagad)</option>
                    <option value="ব্যাংক ট্রান্সফার (Sonali Bank)">
                      ব্যাংক ট্রান্সফার (Sonali Bank)
                    </option>
                    <option value="প্রবাসী রেমিট্যান্স">প্রবাসী রেমিট্যান্স</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    ট্রানজেকশন আইডি (TrxID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="যেমন: BK-9K82M10P"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    মোবাইল নম্বর
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none font-mono-tabular"
                  />
                </div>

                <div className="pt-4">
                  <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4 accent-[#0F2D3C]"
                    />
                    সম্মাননা তালিকায় নাম গোপন রাখুন
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  সংক্ষিপ্ত শুভেচ্ছা বার্তা (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="আপনার বার্তা লিখুন..."
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 focus:border-[#0F2D3C] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#065F46] text-white hover:bg-[#047857] transition-colors whitespace-nowrap shrink-0"
                >
                  <Receipt className="w-4 h-4" />
                  অনুদান সাবমিট করুন ও রসিদ দেখুন
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Honor Wall of Donors */}
        <div className="mt-12 pt-10 border-t border-stone-200">
          <h2 className="text-2xl font-bold text-[#0F2D3C] mb-6">
            দাতা সম্মাননা প্রাচীর (Honor Board of Donors)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {donors.map((donor) => (
              <article
                key={donor.id}
                onClick={() => onNavigate(`/donate/receipt/${donor.id}`)}
                className="p-5 bg-white border border-stone-200 hover:border-[#0F2D3C] transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-stone-500 pb-2 border-b border-stone-100">
                    <span className="text-[#065F46] font-semibold">
                      {donor.tier}
                    </span>
                    <span>{donor.date}</span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-stone-900">
                      {donor.isAnonymous
                        ? 'নাম প্রকাশে অনিচ্ছুক শুভাকাঙ্ক্ষী'
                        : donor.name}
                    </h3>
                    <span className="text-base font-bold text-[#0F2D3C] font-mono-tabular shrink-0">
                      ৳ {donor.amount.toLocaleString('bn-BD')}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 mt-1">
                    {donor.affiliation}
                  </p>
                  <p className="text-xs font-medium text-[#0F2D3C] mt-1.5">
                    খাত: {donor.fundName}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-400 font-mono-tabular">
                    TrxID: {donor.trxId}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F2D3C]">
                    রসিদ পেজ দেখুন
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
