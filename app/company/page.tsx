import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, Heart, Eye } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Company — PAVARISE ETHEREAL',
  description: 'PAVARISE ETHEREAL — India\'s sovereign cognitive cybersecurity company. Built together. Complementary by design.',
}

const VALUES = [
  {
    icon: Shield,
    title: 'Sovereignty First',
    body: 'India\'s threat data belongs in India. Every product decision — every architectural choice — starts with this principle. We will never build a feature that requires data to leave your premises.',
  },
  {
    icon: Eye,
    title: 'Radical Transparency',
    body: 'BUDDI explains every decision it makes. Our code is auditable. Our AI models are inspectable. We publish transparency reports. Security through obscurity is not security.',
  },
  {
    icon: Heart,
    title: 'Ethical by Architecture',
    body: 'Our Moral Constitution is not a document — it is code. Ten constraints, hardcoded, unoverridable. BUDDI cannot be turned against civilians regardless of who is operating it.',
  },
]

const MILESTONES = [
  { year: 'Nov 2026', event: 'PAVARISE ETHEREAL PRIVATE LIMITED incorporated. CIN: U62090AP2026PTC129237.' },
  { year: 'Q4 2026', event: 'BUDDI v2.2 complete — 1,121 source files, 349+ tests passing, 59 API endpoints, 16 web workspaces.' },
  { year: 'Q3 2026', event: 'Web Console v2.2 launched — multi-user browser access, role-based access, forensics, purple team.' },
  { year: 'Q2 2026', event: 'Phase 2–4 complete — FusionEngine, AttackPredictor (196 MITRE transitions), MoralEngine.' },
  { year: 'Q1 2026', event: 'Phase 1 complete — MoodEngine, LogicEngine, MemoryEngine operational.' },
  { year: '2025', event: 'BUDDI concept defined. Architecture designed. Development begins.' },
  { year: '2027', event: 'First enterprise deployments. Government pilot programme. BUDDI Box launch.' },
]

const FOUNDERS = [
  {
    name: 'Ramireddy Lingamdinne',
    role: 'Chief Executive Officer',
    roleColor: '#00D4FF',
    photo: '/images/ramireddy-lingamdinne.png',
    credentials: 'B.Tech CSE · 2024 · M.Tech ML & Deep Learning, NIT Punjab',
    focus: 'Operations · Negotiation · Commercial Strategy',
    bio: 'Leads all commercial and operational functions — client acquisition, team management, investor relations, and partnership development. Demonstrated under real institutional pressure: negotiated directly with faculty leadership to secure resources for his team when funding was cut — and delivered. That skill closes enterprise deals.',
    pills: ['Commercial Strategy', 'Client Acquisition', 'Team Operations'],
    pillColor: 'border-cyan-400 text-cyan-600',
  },
  {
    name: 'Vinay Kumar Ongallu',
    role: 'Chairman & Managing Director',
    roleColor: '#C9A227',
    photo: '/images/vinay-kumar-ongallu.png',
    credentials: 'B.Tech CSE · 2024 · Sole Architect & Engineer — BUDDI v2.2',
    focus: 'Strategy · Architecture · Competitive Intelligence',
    bio: 'Conceived, designed, and built BUDDI entirely from first principles — 1,121 source files, 4-phase cognitive AI, 349/349 tests. No co-authors. No outsourcing. As Chairman and MD, sets the 3-year roadmap, guides the CEO on market positioning, monitors competitive threats, and builds strategic responses before problems become visible.',
    pills: ['Product Architecture', 'Strategic Direction', 'Competitive Intelligence'],
    pillColor: 'border-yellow-500 text-yellow-700',
  },
]

export default function CompanyPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white pt-32 pb-20 border-b border-divider">
        <div className="container-site">
          <div className="max-w-3xl">
            <span className="section-tag">The Company</span>
            <h1 className="font-serif font-bold text-navy text-5xl md:text-6xl leading-tight mb-6">
              Built together.<br />
              <span className="text-gold">Complementary by design.</span>
            </h1>
            <p className="font-sans text-slate text-lg leading-relaxed max-w-2xl">
              PAVARISE ETHEREAL is an Indian sovereign cybersecurity company.
              We build cognitive AI that protects India's most critical institutions —
              without sending a single byte of their data outside the country.
              Incorporated 3 November 2026. CIN: U62090AP2026PTC129237.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#FAFAFA] section-pad">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-tag">Our Mission</span>
              <h2 className="font-serif font-bold text-navy text-4xl leading-tight mb-6">
                India should not depend on foreign governments to protect Indian data.
              </h2>
              <p className="font-sans text-slate leading-relaxed mb-5">
                Every major cybersecurity platform used by Indian banks, government agencies,
                and critical infrastructure today is owned by American companies running
                on American cloud infrastructure. That means Indian threat intelligence —
                data about attacks on Indian systems — is processed in foreign data centres,
                subject to foreign law.
              </p>
              <p className="font-sans text-slate leading-relaxed mb-5">
                We built BUDDI to change this. Not as a nationalist statement — as a
                practical security requirement. A cybersecurity tool that can be switched
                off by a foreign government, accessed under a foreign legal order, or
                disrupted by a foreign supply chain attack is a vulnerability, not a defence.
              </p>
              <p className="font-sans text-slate leading-relaxed">
                BUDDI cannot be switched off by a foreign government. That is not a feature.
                That is the architecture.
              </p>
            </div>

            {/* Stat block */}
            <div className="flex flex-col gap-5">
              {[
                { number: '100%', label: 'Offline operation', sub: 'Zero cloud calls. Verifiable with any network monitor.' },
                { number: 'v2.2', label: 'Current version', sub: 'Phase 1–4 complete. 349+ automated tests passing.' },
                { number: '0', label: 'Foreign dependencies', sub: 'No AWS, Azure, GCP, or foreign AI APIs.' },
                { number: '₹0', label: 'Data egress cost', sub: 'Your data never leaves. No bandwidth billing.' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-card border border-divider p-5 flex gap-4 items-start">
                  <div className="font-serif font-bold text-gold text-3xl leading-none w-20 shrink-0">{stat.number}</div>
                  <div>
                    <div className="font-sans font-bold text-navy text-sm mb-1">{stat.label}</div>
                    <div className="font-sans text-xs text-slate">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white section-pad">
        <div className="container-site">
          <div className="text-center mb-16">
            <span className="section-tag">What We Stand For</span>
            <h2 className="font-serif font-bold text-navy text-4xl md:text-5xl leading-tight">
              Three principles.<br />Non-negotiable.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {VALUES.map(v => {
              const Icon = v.icon
              return (
                <div key={v.title} className="card border-t-4 border-t-gold text-center">
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center mx-auto mb-5">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <h3 className="font-serif font-bold text-navy text-xl mb-3">{v.title}</h3>
                  <p className="font-sans text-sm text-slate leading-relaxed">{v.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-navy section-pad">
        <div className="container-site">
          <div className="text-center mb-14">
            <span className="section-tag" style={{ color: '#C9A227' }}>Progress</span>
            <h2 className="font-serif font-bold text-white text-4xl md:text-5xl leading-tight">
              From concept to<br />
              <span className="text-gold">production AI.</span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            {MILESTONES.map((m, i) => (
              <div key={m.year} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-gold shrink-0 mt-1" />
                  {i < MILESTONES.length - 1 && (
                    <div className="w-px flex-1 bg-white/10 mt-2" />
                  )}
                </div>
                <div className="pb-8 last:pb-0">
                  <div className="font-sans font-bold text-xs tracking-widest text-gold uppercase mb-1">
                    {m.year}
                  </div>
                  <p className="font-sans text-sm text-white/70 leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-white section-pad border-b border-divider">
        <div className="container-site">
          <div className="text-center mb-16">
            <span className="section-tag">The Founders</span>
            <h2 className="font-serif font-bold text-navy text-4xl md:text-5xl leading-tight mb-4">
              Built together.<br />
              Complementary by design.
            </h2>
            <p className="font-sans text-slate max-w-xl mx-auto">
              Two founders. One builds the platform. One takes it to market.
              Both registered directors of PAVARISE ETHEREAL PRIVATE LIMITED,
              incorporated 3 November 2026.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className="bg-white border border-divider rounded-card p-8 flex flex-col gap-5 shadow-card hover:shadow-hover transition-all duration-200"
                style={{ borderTop: `4px solid ${founder.roleColor}` }}
              >
                {/* Photo + Name */}
                <div className="flex items-center gap-5">
                  <div
                    className="relative shrink-0 rounded-full overflow-hidden"
                    style={{
                      width: 80,
                      height: 80,
                      border: `3px solid ${founder.roleColor}`,
                    }}
                  >
                    <Image
                      src={founder.photo}
                      alt={founder.name}
                      width={80}
                      height={80}
                      className="object-cover object-top w-full h-full"
                      style={{ borderRadius: '50%' }}
                    />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-navy text-xl leading-tight">
                      {founder.name}
                    </div>
                    <div
                      className="font-sans font-bold text-xs tracking-widest uppercase mt-1"
                      style={{ color: founder.roleColor }}
                    >
                      {founder.role}
                    </div>
                  </div>
                </div>

                {/* Credentials */}
                <div className="font-sans text-xs text-slate border-t border-divider pt-4">
                  {founder.credentials}
                </div>

                {/* Focus */}
                <div
                  className="font-sans font-bold text-xs tracking-wider uppercase"
                  style={{ color: founder.roleColor }}
                >
                  {founder.focus}
                </div>

                {/* Bio */}
                <p className="font-sans text-sm text-slate leading-relaxed">
                  {founder.bio}
                </p>

                {/* Responsibility pills */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-divider">
                  {founder.pills.map(p => (
                    <span
                      key={p}
                      className={`font-sans font-semibold text-xs px-3 py-1 rounded-full border ${founder.pillColor}`}
                      style={{ background: 'transparent' }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Closing line */}
          <div className="text-center mt-14">
            <div className="gold-line mx-auto mb-5" />
            <p className="font-serif font-bold text-navy text-2xl md:text-3xl">
              One builds the future. One executes it. Both own it.
            </p>
            <p className="font-sans text-slate text-sm mt-3">
              PAVARISE ETHEREAL PRIVATE LIMITED · CIN: U62090AP2026PTC129237 · Incorporated 3 November 2026
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white section-pad border-b border-divider">
        <div className="container-site text-center">
          <div className="gold-line mx-auto mb-8" />
          <h2 className="font-serif font-bold text-navy text-4xl md:text-5xl mb-4">
            Let's talk.
          </h2>
          <p className="font-sans text-slate max-w-lg mx-auto mb-10">
            If you're a CISO, security lead, or government official evaluating
            sovereign cybersecurity options, we want to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold gap-2">
              Request a Demo <ArrowRight size={16} />
            </Link>
            <a href="mailto:pavariseetherealpvtltd@gmail.com" className="btn-outline gap-2">
              Email the Team
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
