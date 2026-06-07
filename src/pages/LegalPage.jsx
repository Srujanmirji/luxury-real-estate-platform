import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Lock, Eye, FileText, CheckCircle, Scale, Bell } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import GlassCard from '../components/GlassCard'

export default function LegalPage() {
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('privacy') // 'privacy' | 'terms' | 'cookies'

  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab)
    }
  }, [location.state])

  // Mock Cookie Settings state for the cookies tab interaction
  const [cookieSettings, setCookieSettings] = useState({
    essential: true, // always true
    analytics: true,
    personalized: false,
    thirdParty: false
  })
  const [savedCookiesNotification, setSavedCookiesNotification] = useState(false)

  const handleToggleCookie = (key) => {
    if (key === 'essential') return
    setCookieSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSaveCookies = (e) => {
    e.preventDefault()
    setSavedCookiesNotification(true)
    setTimeout(() => {
      setSavedCookiesNotification(false)
    }, 4000)
  }

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', icon: Lock },
    { id: 'terms', label: 'Terms of Service', icon: Scale },
    { id: 'cookies', label: 'Cookie Preferences', icon: Eye }
  ]

  return (
    <div className="overflow-hidden min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[48vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Minimalist architectural glass facade"
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200&h=800"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0d0d0d]"></div>
        </div>
        <div className="relative z-10 text-center px-6 pt-16">
          <p className="font-body text-xs font-semibold tracking-widest text-primary uppercase mb-3">
            Governance & Disclosures
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-on-background mb-4">
            Legal Protocols
          </h1>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto italic leading-relaxed">
            Confidentiality, asset security, and transactional transparency frameworks.
          </p>
        </div>
      </section>

      {/* Tab Selectors & Main Content Grid */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-16 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          
          {/* Left Tab Navigation */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="flex flex-col gap-2 font-body text-xs font-semibold tracking-wider uppercase">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3.5 px-6 py-4 rounded-lg transition-all duration-300 border text-left ${
                      isActive
                        ? 'bg-primary text-on-primary border-primary gold-glow font-bold'
                        : 'bg-surface-container-high/40 text-on-surface-variant border-white/5 hover:border-primary/30 hover:text-primary'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Security Stamp Callout */}
            <GlassCard className="p-6 text-left border-primary/20" hoverEffect={false}>
              <div className="flex gap-3.5 items-start">
                <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                <div className="space-y-2 font-body">
                  <p className="text-[10px] font-bold text-primary tracking-widest uppercase">
                    Verification Secured
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    XYZ Estates employs end-to-end encrypted databases and biometric KYC validation to safeguard transaction details.
                  </p>
                  <p className="text-[10px] text-on-surface-variant/50">
                    Latest compliance update: May 2026
                  </p>
                </div>
              </div>
            </GlassCard>
          </aside>

          {/* Right Content Sheet */}
          <main className="lg:col-span-8">
            <GlassCard className="p-8 md:p-12 relative overflow-hidden" hoverEffect={false}>
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
              
              <AnimatePresence mode="wait">
                {activeTab === 'privacy' && (
                  <motion.div
                    key="privacy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 text-on-surface-variant font-body text-sm leading-relaxed"
                  >
                    <div className="border-b border-white/5 pb-6">
                      <h2 className="font-display text-2xl md:text-3xl text-on-surface font-semibold mb-2">Privacy Policy</h2>
                      <p className="text-xs text-primary font-medium tracking-wide">CONFIDENTIAL CLIENT PRIVACY STANDARDS</p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">1. Scope of Information Safeguarded</h3>
                      <p>
                        We operate under a strict confidentiality mandate to match our client profiles. Information compiled includes:
                      </p>
                      <ul className="space-y-2.5 list-disc pl-5">
                        <li>Confidential accreditation data (HNW Accredited certifications, trust indices).</li>
                        <li>KYC parameters, passport identification credentials, and verification logs.</li>
                        <li>Digital portfolio cookies, showing requests, and asset inquiries.</li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">2. Discrete Usage Framework</h3>
                      <p>
                        Client records are processed solely to facilitate acquisitions and custom consultations. We maintain a zero-sharing policy:
                      </p>
                      <p className="italic">
                        Your private transactional footprint is never leased, sold, or distributed to external marketing brokers. Data sharing is restricted exclusively to authorized escrow officers and accredited financial underwriters.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">3. Vault Encryption Standards</h3>
                      <p>
                        Digital archives are hosted inside AES-256 encrypted server environments. Access is dynamically logged and controlled via strict multi-factor biometric authentication parameters. Any physical portfolio catalog matches are dispatched using secure, single-use client links.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'terms' && (
                  <motion.div
                    key="terms"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 text-on-surface-variant font-body text-sm leading-relaxed"
                  >
                    <div className="border-b border-white/5 pb-6">
                      <h2 className="font-display text-2xl md:text-3xl text-on-surface font-semibold mb-2">Terms of Service</h2>
                      <p className="text-xs text-primary font-medium tracking-wide">BROKERAGE REPRESENTATION AGREEMENT</p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">1. Accredited Representation Requirement</h3>
                      <p>
                        Access to listings with the badge <strong className="text-primary">"Off-Market Exclusive"</strong> or <strong className="text-primary">"Premium Tier"</strong> requires active accreditation verification. Clients must provide certified documentation or confirm verification via an authorized private bank curator before viewings are scheduled.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">2. Showing & Calendar Protocols</h3>
                      <p>
                        Confirmed visit sessions in our schedule registry represent reserved agent allocations. Cancelations must be submitted at least 24 hours in advance. Failure to attend scheduled viewings may result in a review of account privileges and profile tier classifications.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-display text-lg text-on-surface font-semibold">3. NDA Binding for Off-Market Assets</h3>
                      <p>
                        By viewing confidential estate details, floor plans, or topographic site parameters, you agree to treat all information as private. Photography, architectural redistribution, or disclosure of listing address locations to third-party publishers is strictly prohibited.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'cookies' && (
                  <motion.div
                    key="cookies"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 text-on-surface-variant font-body text-sm leading-relaxed"
                  >
                    <div className="border-b border-white/5 pb-6">
                      <h2 className="font-display text-2xl md:text-3xl text-on-surface font-semibold mb-2">Cookie Preferences</h2>
                      <p className="text-xs text-primary font-medium tracking-wide">BIOMETRIC LOGGING & PROFILE PRESETS</p>
                    </div>

                    <p>
                      XYZ Estates utilizes custom cookie tags to enhance digital catalog security and personalize portfolio curators:
                    </p>

                    {/* Cookie Form Toggles */}
                    <form onSubmit={handleSaveCookies} className="space-y-6">
                      
                      {/* Essential */}
                      <div className="flex justify-between items-start gap-4 p-4 rounded-lg bg-surface-container/30 border border-white/5">
                        <div className="space-y-1 text-left">
                          <label className="font-display font-semibold text-on-surface text-base flex items-center gap-2">
                            Essential Security Cookies
                            <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary text-[8px] font-bold tracking-wider uppercase">Required</span>
                          </label>
                          <p className="text-xs text-on-surface-variant/80">
                            Enables secure portal switches, multi-factor logins, and active Redux state retention.
                          </p>
                        </div>
                        <div className="pt-1 select-none">
                          <div className="w-12 h-6 rounded-full bg-primary/20 border border-primary/50 relative flex items-center px-1 cursor-not-allowed">
                            <div className="w-4 h-4 rounded-full bg-primary translate-x-6"></div>
                          </div>
                        </div>
                      </div>

                      {/* Analytics */}
                      <div className="flex justify-between items-start gap-4 p-4 rounded-lg bg-surface-container/30 border border-white/5">
                        <div className="space-y-1 text-left">
                          <label className="font-display font-semibold text-on-surface text-base cursor-pointer" htmlFor="cookies-analytics">
                            Analytics & Performance
                          </label>
                          <p className="text-xs text-on-surface-variant/80">
                            Helps monitor monthly market charts, agent leaderboard closing statistics, and catalog clicks.
                          </p>
                        </div>
                        <div className="pt-1">
                          <button
                            type="button"
                            id="cookies-analytics"
                            onClick={() => handleToggleCookie('analytics')}
                            className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 border outline-none ${
                              cookieSettings.analytics
                                ? 'bg-primary/20 border-primary/50'
                                : 'bg-surface-container-highest border-white/10'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full transition-transform ${
                              cookieSettings.analytics ? 'bg-primary translate-x-6' : 'bg-on-surface-variant translate-x-0'
                            }`}></div>
                          </button>
                        </div>
                      </div>

                      {/* Personalized */}
                      <div className="flex justify-between items-start gap-4 p-4 rounded-lg bg-surface-container/30 border border-white/5">
                        <div className="space-y-1 text-left">
                          <label className="font-display font-semibold text-on-surface text-base cursor-pointer" htmlFor="cookies-personalized">
                            Personalized Curations
                          </label>
                          <p className="text-xs text-on-surface-variant/80">
                            Pre-filters property types, saves advisor scheduling favorites, and provides bespoke UI presets.
                          </p>
                        </div>
                        <div className="pt-1">
                          <button
                            type="button"
                            id="cookies-personalized"
                            onClick={() => handleToggleCookie('personalized')}
                            className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 border outline-none ${
                              cookieSettings.personalized
                                ? 'bg-primary/20 border-primary/50'
                                : 'bg-surface-container-highest border-white/10'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded-full transition-transform ${
                              cookieSettings.personalized ? 'bg-primary translate-x-6' : 'bg-on-surface-variant translate-x-0'
                            }`}></div>
                          </button>
                        </div>
                      </div>

                      {/* Notification overlay */}
                      <AnimatePresence>
                        {savedCookiesNotification && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="bg-primary/10 border border-primary/20 text-primary p-4 rounded-lg flex items-center gap-3 text-xs"
                          >
                            <CheckCircle className="w-5 h-5" />
                            <span>Privacy settings successfully updated and saved locally.</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container py-4 rounded font-body text-xs font-bold tracking-widest uppercase transition-transform duration-300 active:scale-98 gold-glow shadow-xl shadow-primary/10"
                      >
                        SAVE PREFERENCES
                      </button>

                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

            </GlassCard>
          </main>

        </div>
      </section>
    </div>
  )
}
