import { Heart, Globe, HandHeart, Landmark, ShieldCheck } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { AnimatedSection } from '../common/AnimatedSection';
import donateNewImg from '../../assets/donate_new.png';

export const HomeDonationsSection: React.FC = () => {
  const funds = [
    {
      name: "1. General Fund",
      tagline: "Tithes & Sanctuary Upkeep",
      description: "Supports day-to-day church ministry, weekly Sunday services, pastoral care, and sanctuary maintenance.",
      icon: <Landmark className="w-5 h-5 text-church-gold" />
    },
    {
      name: "2. Mission Fund",
      tagline: "Global Gospel Evangelism",
      description: "Directly funds missionary church planters and spreading the good news of Jesus Christ to every people group.",
      icon: <Globe className="w-5 h-5 text-church-gold" />
    },
    {
      name: "3. Relief Fund",
      tagline: "Emergency Community Benevolence",
      description: "Provides grocery boxes, winter assistance, emergency shelter, and practical care for families in distress.",
      icon: <HandHeart className="w-5 h-5 text-church-gold" />
    }
  ];

  return (
    <section id="donations" className="py-20 lg:py-28 bg-church-cream-soft border-b border-church-cream-warm">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-church-gold-100 border border-church-gold-300 text-church-navy text-xs font-bold uppercase tracking-wider">
            <span>7 — Donations & Stewardship</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-church-navy tracking-tight">
            Worship Through Generous Giving
          </h2>

          <p className="text-base text-church-text-muted leading-relaxed">
            Support the ministries, benevolence, and mission work of Mount Sinai Church of God through safe, secure online giving or direct PayPal contribution.
          </p>
        </div>

        {/* Giving Address Banner */}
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

        {/* 3 Dedicated Funds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {funds.map((f, idx) => (
            <AnimatedSection key={f.name} delay={idx * 0.1}>
              <div className="p-6 rounded-3xl bg-white border border-church-cream-warm shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-church-cream-warm flex items-center justify-center">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-church-navy">
                      {f.name}
                    </h3>
                    <p className="text-xs font-semibold text-church-gold-700">
                      {f.tagline}
                    </p>
                  </div>
                  <p className="text-xs text-church-text-muted leading-relaxed">
                    {f.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-church-cream-warm">
                  <Button
                    to={`/donate#${idx === 0 ? 'general' : idx === 1 ? 'mission' : 'relief'}`}
                    variant="outline"
                    size="sm"
                    className="w-full justify-center text-xs font-semibold"
                  >
                    Give to This Fund
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center space-y-3">
          <div className="flex items-center justify-center space-x-2 text-xs text-church-text-muted">
            <ShieldCheck className="w-4 h-4 text-church-gold" />
            <span>Encrypted processing. Tax-deductible receipts issued for all contributions.</span>
          </div>

          <div>
            <Button to="/donate" variant="gold" size="md" icon={<Heart className="w-4 h-4 fill-church-navy/20" />}>
              Open Full Online Giving Page
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
