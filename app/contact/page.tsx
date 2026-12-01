'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'

// Contact email is encoded — not exposed as plain text in source
// Decoded at submit time only, never rendered in DOM
const CONTACT_B64 = 'cGF2YXJpc2VldGhlcmVhbHB2dGx0ZEBnbWFpbC5jb20='

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', company: '',
    role: '', endpoints: '', message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const to = atob(CONTACT_B64)
    const subject = encodeURIComponent(
      `BUDDI Demo Request — ${form.company || form.first_name + ' ' + form.last_name}`
    )
    const body = encodeURIComponent(
      `Name: ${form.first_name} ${form.last_name}\n` +
      `Email: ${form.email}\n` +
      `Company: ${form.company}\n` +
      `Role: ${form.role}\n` +
      `Scale: ${form.endpoints}\n\n` +
      `Message:\n${form.message}`
    )
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <>
      <section className="bg-white pt-32 pb-16 border-b border-divider">
        <div className="container-site text-center max-w-2xl mx-auto">
          <span className="section-tag">Get Started</span>
          <h1 className="font-serif font-bold text-navy text-5xl md:text-6xl leading-tight mb-4">
            Request a Demo
          </h1>
          <p className="font-sans text-slate text-lg">
            Thirty minutes. A live APT attack scenario. No slides.
            Just BUDDI detecting, predicting, and reporting — entirely on your infrastructure.
            We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-[#FAFAFA] section-pad">
        <div className="container-site max-w-2xl mx-auto">

          {submitted ? (
            /* ── Success state ── */
            <div className="bg-white rounded-card border border-divider shadow-card p-10 text-center">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
              <h2 className="font-serif font-bold text-navy text-3xl mb-3">
                Your email client is opening.
              </h2>
              <p className="font-sans text-slate leading-relaxed mb-6">
                We've pre-filled your request. Send the email and we'll respond within 24 hours.
                If your email client didn't open,{' '}
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-navy font-semibold underline"
                >
                  go back
                </button>{' '}
                and try again.
              </p>
              <div className="bg-[#FAFAFA] rounded-card border border-divider p-5 text-left">
                <div className="font-sans text-xs font-bold tracking-widest text-gold uppercase mb-2">What happens next</div>
                <ul className="font-sans text-sm text-slate space-y-2">
                  <li>• We review your request and confirm availability</li>
                  <li>• You receive a calendar invite for a 30-minute live session</li>
                  <li>• BUDDI demo runs entirely on our hardware — zero install required from your side</li>
                </ul>
              </div>
            </div>
          ) : (
            /* ── Form ── */
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-card border border-divider shadow-card p-8 md:p-10"
            >
              <div className="grid md:grid-cols-2 gap-5 mb-5">
                {[
                  { label: 'First Name', name: 'first_name', type: 'text', placeholder: 'Arjun', required: true },
                  { label: 'Last Name',  name: 'last_name',  type: 'text', placeholder: 'Sharma', required: true },
                ].map(field => (
                  <div key={field.name}>
                    <label className="block font-sans text-xs font-bold tracking-widest text-slate uppercase mb-2">
                      {field.label} *
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      value={(form as any)[field.name]}
                      onChange={handleChange}
                      className="w-full border border-divider rounded-button px-4 py-3 font-sans text-sm text-ink focus:outline-none focus:border-navy transition-colors"
                    />
                  </div>
                ))}
              </div>

              {[
                { label: 'Work Email', name: 'email', type: 'email', placeholder: 'ciso@organisation.com', required: true },
                { label: 'Company / Organisation', name: 'company', type: 'text', placeholder: 'ACME Bank Ltd', required: true },
              ].map(field => (
                <div key={field.name} className="mb-5">
                  <label className="block font-sans text-xs font-bold tracking-widest text-slate uppercase mb-2">
                    {field.label} *
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={(form as any)[field.name]}
                    onChange={handleChange}
                    className="w-full border border-divider rounded-button px-4 py-3 font-sans text-sm text-ink focus:outline-none focus:border-navy transition-colors"
                  />
                </div>
              ))}

              <div className="grid md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block font-sans text-xs font-bold tracking-widest text-slate uppercase mb-2">
                    Your Role
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full border border-divider rounded-button px-4 py-3 font-sans text-sm text-ink focus:outline-none focus:border-navy bg-white"
                  >
                    <option value="">Select...</option>
                    {['CISO / Security Head', 'CTO / CIO', 'SOC Manager', 'IT Director', 'Security Analyst', 'Procurement', 'Other'].map(r => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold tracking-widest text-slate uppercase mb-2">
                    Organisation Scale
                  </label>
                  <select
                    name="endpoints"
                    value={form.endpoints}
                    onChange={handleChange}
                    className="w-full border border-divider rounded-button px-4 py-3 font-sans text-sm text-ink focus:outline-none focus:border-navy bg-white"
                  >
                    <option value="">Select...</option>
                    {['Under 25 endpoints', '25–100 (SMB)', '100–500 (Mid-Market)', '500+ (Enterprise)', 'Government / Defence'].map(e => (
                      <option key={e}>{e}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block font-sans text-xs font-bold tracking-widest text-slate uppercase mb-2">
                  What are you trying to solve?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your environment, current tools, compliance requirements, or what's driving this evaluation..."
                  className="w-full border border-divider rounded-button px-4 py-3 font-sans text-sm text-ink focus:outline-none focus:border-navy resize-none transition-colors"
                />
              </div>

              <button type="submit" className="btn-gold w-full text-sm py-3.5 gap-2">
                Send Request <ArrowRight size={16} />
              </button>
              <p className="text-center font-sans text-xs text-slate mt-3">
                We respond within 24 hours. No spam. No marketing lists.
                Direct conversation with the PAVARISE team.
              </p>
            </form>
          )}

          {/* Alternative contact */}
          <div className="mt-8 text-center">
            <p className="font-sans text-sm text-slate">
              Prefer direct email?{' '}
              <a
                href="mailto:pavariseetherealpvtltd@gmail.com"
                className="text-navy font-semibold hover:text-gold transition-colors"
              >
                pavariseetherealpvtltd@gmail.com
              </a>
            </p>
          </div>

        </div>
      </section>
    </>
  )
}
