import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Clock, Landmark, Users, MessageCircle, Check } from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState('Acquisition Interest')
  const [message, setMessage] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Label focus interactions
  const [focusName, setFocusName] = useState(false)
  const [focusEmail, setFocusEmail] = useState(false)
  const [focusMessage, setFocusMessage] = useState(false)

  const handleContactSubmit = (e) => {
    e.preventDefault()
    if (!name || !email) return
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setName('')
      setEmail('')
      setMessage('')
    }, 4500)
  }

  const hubs = [
    {
      city: 'London',
      address: 'Mayfair Square',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADDIiN2ezj_XFLQ2VrjA7KCOr-lNhzKZ_C_r15eBdLFH7NI_NDCf7fCaNSm8VyfIFWLBlGFxiYrEZvTyOOLxuPfkQXX9HQ8zCNciLaI8CURbWTIlU42TLzP4GHxs4LanSXfHrnqxDGP868HyXIlC3GZTwFZb-tRsCopPqxqvB8g-936dj8VEkCFaVhAKZEmvHsg2Qqacc-laMn8kJcYBjRyG23GFmbIllULW3netTu6l4QHqOvGHVhGWDPrl35tKlxFc-NzwoTpeMH'
    },
    {
      city: 'New York',
      address: '5th Avenue',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqmmSnHXMQnZTK_epwneAWqT84AGmIJymb17cKY0Nv5vdNICZU6HFUOVz6oakOFufr8qqT9azdkQxTbfR_SB9e4cwrxLYsOqqGRbeUmXNdX0NR5Zo1yMP4OnZ6o2EOAmge-KghMiSG0rClhEVyxb3ktlcvmH7Uu8nabrWIljPvITMCGhs25xvfHITIFBJZ22X4RsQFp9cFgdy49_nZhGyoPEmK7su_m8USmOauotppmkLIH6ldfR4G6E_pHBpgF-FAKOaykmmvcv5g'
    },
    {
      city: 'Dubai',
      address: 'Downtown Boulevard',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA4hUaDr1HqfQWKXr94WVm0l17w7k0oRPiEpSCrjcLm6JgNrRma_3k0EVLHseQTO9eF8-OGLgy4eulDELYQBMX81b9fJiiCewHSQuZYSrf725NLO9v9PGqnLUU9Agy9IMdIiYWoYrY0cqfjbycJOSrTrMTCwZyh37x_pWFC9TiEvCD5jD-QDlm-YyygYte4IXfSSv30Su6sRsuHz1cLdGvhyZ3sNZRaMonhutdM_VKk6TpegK-lz8hnDnJj9mz429z244BEcVSfCi3'
    }
  ]

  return (
    <div className="overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Corporate skyscraper twilight background"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKkpul8LDTUvQEuRjzIfZ1GubvUPZpCjhHJHW4zio6-TGjl831Ne1fjLwR88jtENHOxHcPyYJfN9CopKCqIrv2jGEYpTvDnVjcjoJXigQudEVvhg3GkYfzNX_HkIJrTT6YwmHkK01kY8KPRP3Q1j5kXn4xFKBM1HW95w1xhhQzV8RLEldLrbJQgq4YQS2wC3LuCDHUySvXXqoCqvkcOWuZDpMeO8RCJnFpyUkFIn4iBxwMqIJsdCVDj17j4aDMN3skA6tgBKT3T8vR"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-background"></div>
        </div>
        <div className="relative z-10 text-center px-6 pt-16">
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-on-background mb-4">
            Get in Touch
          </h1>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto italic leading-relaxed">
            Discrete, professional, and dedicated to your vision of luxury.
          </p>
        </div>
      </section>

      {/* Channels & Forms */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-20 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          
          {/* Direct channels */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-display text-2xl md:text-4xl text-primary mb-6">Direct Channels</h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Connect directly with our specialty teams for targeted client representation.
              </p>
            </div>

            <div className="space-y-8">
              {/* Channel 1 */}
              <div className="flex gap-5 items-start group">
                <div className="bg-surface-container-high p-4 rounded-full border border-white/5 group-hover:border-primary/50 transition-colors">
                  <Landmark className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] font-bold text-primary tracking-widest uppercase mb-1">
                    Sales & Acquisitions
                  </p>
                  <p className="font-display text-lg sm:text-xl text-on-surface">sales@xyzestates.com</p>
                  <p className="font-body text-xs text-on-surface-variant mt-1">+44 (0) 20 7946 0123</p>
                </div>
              </div>

              {/* Channel 2 */}
              <div className="flex gap-5 items-start group">
                <div className="bg-surface-container-high p-4 rounded-full border border-white/5 group-hover:border-primary/50 transition-colors">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] font-bold text-primary tracking-widest uppercase mb-1">
                    Private Concierge
                  </p>
                  <p className="font-display text-lg sm:text-xl text-on-surface">private@xyzestates.com</p>
                  <p className="font-body text-xs text-on-surface-variant mt-1">Available 24/7 for Members</p>
                </div>
              </div>

              {/* Channel 3 */}
              <div className="flex gap-5 items-start group">
                <div className="bg-surface-container-high p-4 rounded-full border border-white/5 group-hover:border-primary/50 transition-colors">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-body text-[10px] font-bold text-primary tracking-widest uppercase mb-1">
                    Press & Media
                  </p>
                  <p className="font-display text-lg sm:text-xl text-on-surface">media@xyzestates.com</p>
                  <p className="font-body text-xs text-on-surface-variant mt-1">Interviews & editorial catalogs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Secure Form Card */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 md:p-12 relative overflow-hidden" hoverEffect={false}>
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent"></div>
              
              <AnimatePresence>
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary text-primary flex items-center justify-center shadow-[0_0_20px_rgba(242,202,80,0.15)]">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl text-primary font-semibold">Message Dispatched</h3>
                    <p className="font-body text-xs text-on-surface-variant max-w-sm leading-relaxed">
                      Your confidential message has been secured. An acquisitions advisor will review the details and respond shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-8">
                    {/* Name */}
                    <div className="relative border-b border-outline-variant/50 py-2.5">
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setFocusName(true)}
                        onBlur={() => setFocusName(name !== '')}
                        className="w-full bg-transparent border-0 text-on-surface focus:ring-0 px-0 outline-none font-body text-sm placeholder-transparent"
                        type="text"
                        id="contact-name"
                      />
                      <label
                        className={`absolute left-0 transition-all duration-300 font-body text-xs tracking-wider uppercase ${
                          focusName || name !== ''
                            ? '-top-3.5 text-primary text-[9px]'
                            : 'top-3 text-on-surface-variant'
                        }`}
                        htmlFor="contact-name"
                      >
                        Full Name *
                      </label>
                    </div>

                    {/* Email */}
                    <div className="relative border-b border-outline-variant/50 py-2.5">
                      <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusEmail(true)}
                        onBlur={() => setFocusEmail(email !== '')}
                        className="w-full bg-transparent border-0 text-on-surface focus:ring-0 px-0 outline-none font-body text-sm placeholder-transparent"
                        type="email"
                        id="contact-email"
                      />
                      <label
                        className={`absolute left-0 transition-all duration-300 font-body text-xs tracking-wider uppercase ${
                          focusEmail || email !== ''
                            ? '-top-3.5 text-primary text-[9px]'
                            : 'top-3 text-on-surface-variant'
                        }`}
                        htmlFor="contact-email"
                      >
                        Email Address *
                      </label>
                    </div>

                    {/* Inquiry Type */}
                    <div className="relative border-b border-outline-variant/50 py-2">
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full bg-transparent border-0 text-on-surface focus:ring-0 px-0 outline-none font-body text-sm cursor-pointer"
                        id="contact-interest"
                      >
                        <option className="bg-surface">Acquisition Interest</option>
                        <option className="bg-surface">Asset Liquidation</option>
                        <option className="bg-surface">Management Inquiry</option>
                        <option className="bg-surface">Other</option>
                      </select>
                      <label className="absolute -top-3.5 left-0 font-body text-[9px] font-bold text-primary tracking-wider uppercase">
                        Nature of Inquiry
                      </label>
                    </div>

                    {/* Message */}
                    <div className="relative border-b border-outline-variant/50 py-2.5">
                      <textarea
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onFocus={() => setFocusMessage(true)}
                        onBlur={() => setFocusMessage(message !== '')}
                        className="w-full bg-transparent border-0 text-on-surface focus:ring-0 px-0 outline-none font-body text-sm placeholder-transparent resize-none"
                        rows={4}
                        id="contact-message"
                      />
                      <label
                        className={`absolute left-0 transition-all duration-300 font-body text-xs tracking-wider uppercase ${
                          focusMessage || message !== ''
                            ? '-top-3.5 text-primary text-[9px]'
                            : 'top-3 text-on-surface-variant'
                        }`}
                        htmlFor="contact-message"
                      >
                        Tell us about your requirements *
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-body text-xs font-bold tracking-widest uppercase py-5 rounded-lg transition-transform duration-300 active:scale-98 gold-glow shadow-xl shadow-primary/10"
                    >
                      SEND MESSAGE
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Global Locations */}
      <section className="py-24 bg-surface-container-lowest border-t border-white/5 text-left">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <h2 className="font-display text-3xl md:text-5xl text-center mb-16">Global Hubs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {hubs.map((hub, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl h-[380px] cursor-pointer">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s]"
                  alt={hub.city}
                  src={hub.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-display text-2xl text-on-surface mb-1">{hub.city}</h3>
                  <p className="font-body text-[10px] font-bold text-primary tracking-widest uppercase">
                    {hub.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
