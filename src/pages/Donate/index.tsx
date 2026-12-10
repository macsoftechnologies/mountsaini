import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
// import confetti from 'canvas-confetti';
import { SEO } from '../../components/common/SEO';
import { PageHero } from '../../components/hero/PageHero';
import { Container } from '../../components/common/Container';
// import { Button } from '../../components/common/Button';
// import { siteConfig } from '../../data/siteConfig';
import donateNewImg from '../../assets/donate_new.png';
import {
  // Heart,
  // ShieldCheck,
  // Building,
  // CheckCircle2,
  // Copy,
  // Mail,
  // Sparkles,
  // ExternalLink,
  Globe,
  HandHeart,
  Landmark
} from 'lucide-react';

export const DonatePage: React.FC = () => {
  const location = useLocation();
  // const [amount, setAmount] = useState<number | string>(100);
  // const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [fund, setFund] = useState<string>('1. General Fund');
  // const [isGiving, setIsGiving] = useState(false);
  // const [givenSuccess, setGivenSuccess] = useState(false);
  // const [copiedBank, setCopiedBank] = useState(false);

  // Synchronize location.hash with fund designation
  useEffect(() => {
    const hash = location.hash.replace('#', '').toLowerCase();
    if (hash === 'general') {
      setFund('1. General Fund');
    } else if (hash === 'mission') {
      setFund('2. Mission Fund');
    } else if (hash === 'relief') {
      setFund('3. Relief Fund');
    }
  }, [location.hash]);

  // const presetAmounts = [25, 50, 100, 250, 500];

  const clientFunds = [
    {
      id: 'general',
      name: '1. General',
      fullName: '1. General Fund',
      tagline: 'Church Operations & Tithes',
      description: 'Supports weekly Sunday worship, pastoral ministry, sanctuary maintenance, and core church initiatives.',
      icon: <Landmark className="w-5 h-5 text-church-gold" />
    },
    {
      id: 'mission',
      name: '2. Mission',
      fullName: '2. Mission Fund',
      tagline: 'Global Gospel Outreach',
      description: 'Directly funds evangelism, missionary church planters, and taking the good news of Jesus to every people group.',
      icon: <Globe className="w-5 h-5 text-church-gold" />
    },
    {
      id: 'relief',
      name: '3. Relief',
      fullName: '3. Relief Fund',
      tagline: 'Compassion & Community Benevolence',
      description: 'Provides emergency food, winter clothing, shelter support, and humanitarian aid to families in crisis.',
      icon: <HandHeart className="w-5 h-5 text-church-gold" />
    }
  ];

  /*
  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGiving(true);

    setTimeout(() => {
      setIsGiving(false);
      setGivenSuccess(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#0A192F', '#E6D07E', '#FFFFFF']
      });
    }, 1000);
  };

  const handleCopyBank = () => {
    const details = `Mount Sinai Church of God
Bank: ${siteConfig.donation.bankName}
Account: ${siteConfig.donation.accountNumber}
Routing: ${siteConfig.donation.routingOrIfsc}`;
    navigator.clipboard.writeText(details);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 3000);
  };

  // Build direct PayPal giving URL with selected fund and amount
  const getPayPalDonateUrl = () => {
    const encodedFund = encodeURIComponent(`Mount Sinai Church of God - ${fund}`);
    return `https://www.paypal.com/donate?business=give%40mountsinaicog.org&item_name=${encodedFund}&currency_code=USD`;
  };
  */

  return (
    <>
      <SEO
        title="Donate & Online Giving — PayPal & Ministry Funds"
        description="Support Mount Sinai Church of God through secure PayPal giving or direct contribution. Designate your gift to 1. General, 2. Mission, or 3. Relief."
        canonical="https://mountsinaicog.org/donate"
      />

      <PageHero
        title="Worship Through Giving"
        subtitle="Every gift supports our calling to preach the uncompromised Word of God, minister to the total person, and bless communities in need."
        badge="Generosity & Stewardship"
        breadcrumbs={[{ label: 'Donate' }]}
      />

      {/* 3 Dedicated Client Funds Showcase */}
      <section id="funds" className="pt-2 pb-12 bg-church-cream-soft border-b border-church-cream-warm scroll-mt-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-8 space-y-2">
            <span className="text-xs uppercase tracking-widest text-church-gold font-semibold">
              Designate Your Contribution
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-church-navy">
              Three Dedicated Ministry Funds
            </h2>
            <p className="text-xs sm:text-sm text-church-text-muted">
              Choose the fund that the Lord places on your heart to support today.
            </p>
          </div>

          {/* Giving Address Card */}
          <div className="max-w-4xl mx-auto mb-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#003087] via-[#00457C] to-[#0079C1] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="font-serif font-bold text-xl text-white block">
                Please make your gifts to:
              </span>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                Mount Sinai Church of God,
                <br />
                5313 Robin Rd,
                <br />
                Garland, Texas 75043
                <br />
                Phone: +1 (469) 360-5735
              </p>
            </div>

            <img
              src={donateNewImg}
              alt="Mount Sinai Church of God Giving"
              className="w-48 sm:w-56 h-auto rounded-2xl object-cover shadow-md shrink-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clientFunds.map((item) => (
              <div
                key={item.id}
                id={item.id}
                onClick={() => setFund(item.fullName)}
                className={`cursor-pointer p-6 rounded-3xl bg-white border transition-all space-y-3 scroll-mt-24 ${fund === item.fullName
                    ? 'border-church-gold ring-2 ring-church-gold shadow-md scale-[1.02]'
                    : 'border-church-cream-warm hover:border-church-gold/60 shadow-soft'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-church-cream-warm flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${fund === item.fullName ? 'bg-church-gold text-church-navy' : 'bg-church-cream-warm text-church-slate'
                    }`}>
                    {fund === item.fullName ? 'Selected' : 'Click to Select'}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-church-navy">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold text-church-gold-700">
                    {item.tagline}
                  </p>
                </div>

                <p className="text-xs text-church-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Main Donation Section (commented out)
      <section className="py-16 lg:py-24 bg-church-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Interactive Giving Card * /}
            <div className="lg:col-span-7 space-y-8">
              {/* PayPal Direct Express Banner * /}
              <div id="paypal" className="p-6 rounded-3xl bg-gradient-to-r from-[#003087] via-[#00457C] to-[#0079C1] text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif font-bold text-lg tracking-wide text-white">
                      PayPal Giving
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/20 text-[10px] uppercase font-bold tracking-wider">
                      Verified
                    </span>
                  </div>
                  <p className="text-xs text-blue-100 leading-relaxed max-w-sm">
                    Give instantly and safely with PayPal, debit or credit card, or your PayPal balance.
                  </p>
                </div>

                <a
                  href={getPayPalDonateUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-[#FFC439] hover:bg-[#ffbb1a] text-[#003087] font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:scale-105 shrink-0"
                >
                  <span>Give via PayPal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Online Giving Form * /}
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-church-cream-warm shadow-elevated">
                {givenSuccess ? (
                  <div className="py-12 px-4 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-serif font-bold text-church-navy">
                        Thank You For Your Heartfelt Giving!
                      </h3>
                      <p className="text-sm text-church-text-muted max-w-md mx-auto leading-relaxed">
                        May the Lord abundantly bless your generosity. Your contribution of <strong className="text-church-navy font-bold">${amount}</strong> to the <em>{fund}</em> will bear fruit in lives transformed.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-church-cream-soft border border-church-gold-200 text-xs text-church-text-muted max-w-sm mx-auto">
                      A confirmation record has been prepared. Mount Sinai Church of God stewards every dollar with complete transparency and prayerful accountability.
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setGivenSuccess(false)}
                      className="mt-4"
                    >
                      Make Another Gift
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleDonateSubmit} className="space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-serif font-bold text-church-navy">
                        Online Giving Form
                      </h3>
                      <p className="text-xs text-church-text-muted">
                        Designate your contribution to one of our three dedicated funds.
                      </p>
                    </div>

                    {/* Frequency Toggle * /}
                    <div className="grid grid-cols-2 p-1.5 bg-church-cream-warm rounded-2xl">
                      <button
                        type="button"
                        onClick={() => setFrequency('one-time')}
                        className={`py-2.5 text-xs font-semibold rounded-xl transition-all ${
                          frequency === 'one-time'
                            ? 'bg-church-navy text-white shadow-sm'
                            : 'text-church-navy hover:text-church-gold'
                        }`}
                      >
                        One-Time Gift
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`py-2.5 text-xs font-semibold rounded-xl transition-all ${
                          frequency === 'monthly'
                            ? 'bg-church-navy text-white shadow-sm'
                            : 'text-church-navy hover:text-church-gold'
                        }`}
                      >
                        Monthly Recurring Tithe
                      </button>
                    </div>

                    {/* Amount Selector * /}
                    <div className="space-y-3">
                      <label className="block text-xs font-semibold text-church-navy uppercase tracking-wider">
                        Gift Amount (USD)
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {presetAmounts.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAmount(preset)}
                            className={`py-3 rounded-xl font-serif text-base font-bold transition-all border ${
                              amount === preset
                                ? 'bg-church-gold text-church-navy border-church-gold shadow-gold'
                                : 'bg-church-cream/30 text-church-navy border-church-cream-warm hover:border-church-gold'
                            }`}
                          >
                            ${preset}
                          </button>
                        ))}
                      </div>

                      {/* Custom Amount Input * /}
                      <div className="relative pt-2">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-church-text-muted font-bold text-base">
                          $
                        </span>
                        <input
                          type="number"
                          min="1"
                          placeholder="Or enter custom amount"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full pl-8 pr-4 py-3 rounded-xl border border-church-cream-warm bg-church-cream/30 text-church-navy font-medium text-sm focus:outline-none focus:ring-2 focus:ring-church-gold"
                        />
                      </div>
                    </div>

                    {/* Client 3 Funds Designation Dropdown * /}
                    <div>
                      <label htmlFor="fund" className="block text-xs font-semibold text-church-navy uppercase tracking-wider mb-1.5">
                        Designate This Gift <span className="text-church-gold font-bold">*</span>
                      </label>
                      <select
                        id="fund"
                        value={fund}
                        onChange={(e) => setFund(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-church-cream-warm bg-church-cream/30 text-church-navy text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-church-gold"
                      >
                        <option value="1. General Fund">1. General Fund (Tithes & Church Operations)</option>
                        <option value="2. Mission Fund">2. Mission Fund (Global Gospel Outreach & Evangelism)</option>
                        <option value="3. Relief Fund">3. Relief Fund (Emergency Aid & Community Benevolence)</option>
                      </select>
                    </div>

                    {/* Dual Action Buttons * /}
                    <div className="pt-2 space-y-3">
                      <Button
                        type="submit"
                        variant="gold"
                        size="lg"
                        disabled={isGiving || !amount}
                        className="w-full justify-center shadow-gold font-semibold"
                        icon={<Heart className="w-4 h-4 fill-church-navy/20" />}
                      >
                        {isGiving ? 'Processing Gift...' : `Complete $${amount} Gift (${fund})`}
                      </Button>

                      <a
                        href={getPayPalDonateUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-full border-2 border-[#003087] text-[#003087] hover:bg-[#003087]/5 font-semibold text-xs flex items-center justify-center space-x-2 transition-all uppercase tracking-wider"
                      >
                        <span>Or Pay Directly with PayPal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="flex items-center justify-center space-x-2 text-xs text-church-text-muted pt-1">
                      <ShieldCheck className="w-4 h-4 text-church-gold" />
                      <span>Encrypted, secure processing. Tax receipt provided.</span>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Scripture, Bank ACH, In-Person * /}
            <div className="lg:col-span-5 space-y-6">
              {/* Scripture Card * /}
              <div className="p-6 rounded-3xl bg-church-navy text-white space-y-3">
                <div className="w-8 h-8 rounded-lg bg-church-gold/20 text-church-gold flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <blockquote className="font-serif italic text-church-navy-100 text-sm sm:text-base leading-relaxed">
                  "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
                </blockquote>
                <p className="text-xs font-semibold text-church-gold uppercase tracking-wider">
                  — 2 Corinthians 9:7
                </p>
              </div>

              {/* Direct Bank Transfer Details * /}
              <div className="p-6 rounded-3xl bg-white border border-church-cream-warm shadow-soft space-y-4">
                <div className="flex items-center justify-between border-b border-church-cream-warm pb-3">
                  <div className="flex items-center space-x-2.5">
                    <Building className="w-5 h-5 text-church-gold" />
                    <h3 className="font-serif font-bold text-base text-church-navy">
                      Direct Bank Wire / ACH
                    </h3>
                  </div>
                  <button
                    onClick={handleCopyBank}
                    className="inline-flex items-center space-x-1 text-xs text-church-gold hover:underline font-semibold"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedBank ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                </div>

                <div className="space-y-2 text-xs text-church-text-muted">
                  <p><strong className="text-church-navy">Account Name:</strong> {siteConfig.donation.accountName}</p>
                  <p><strong className="text-church-navy">Bank Name:</strong> {siteConfig.donation.bankName}</p>
                  <p><strong className="text-church-navy">Account Number:</strong> {siteConfig.donation.accountNumber}</p>
                  <p><strong className="text-church-navy">Routing Number:</strong> {siteConfig.donation.routingOrIfsc}</p>
                  <p><strong className="text-church-navy">Zelle / PayPal Email:</strong> {siteConfig.donation.paypalOrZelle}</p>
                </div>
              </div>

              {/* In-Person & Mail * /}
              <div className="p-6 rounded-3xl bg-white border border-church-cream-warm shadow-soft space-y-3">
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-5 h-5 text-church-gold" />
                  <h3 className="font-serif font-bold text-base text-church-navy">
                    Give by Mail or During Worship
                  </h3>
                </div>
                <p className="text-xs text-church-text-muted leading-relaxed">
                  You are warmly invited to give during any of our weekly Sunday services or mail your contribution payable to <strong>Mount Sinai Church of God</strong>:
                </p>
                <div className="p-3.5 bg-church-cream-soft rounded-2xl text-xs text-church-navy font-mono border border-church-cream-warm">
                  {siteConfig.contact.address}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      */}
    </>
  );
};
