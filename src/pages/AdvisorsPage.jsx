import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Phone, Calendar, ArrowRight, X, Check, Award, MapPin, Briefcase } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { useDispatch } from 'react-redux'
import { addBooking } from '../store/bookingsSlice'

export default function AdvisorsPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [activeFilter, setActiveFilter] = useState('All Regions')
  const [selectedAdvisor, setSelectedAdvisor] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // Booking Form State
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('10:00 AM')
  const [bookingType, setBookingType] = useState('Private Advisory Consultation')
  const [isBooked, setIsBooked] = useState(false)

  const filters = ['All Regions', 'North America', 'Europe', 'Asia-Pacific']

  const advisors = [
    {
      id: 'elena-vance',
      name: 'Elena Vance',
      role: 'Global Partner & Senior Estates Curator',
      region: 'Europe & Coastal US',
      filterRegion: 'Europe',
      offices: 'Monaco / Malibu',
      experience: '18+ Years',
      specialties: ['Waterfront Villas', 'Historical Manors', 'Private Islands'],
      email: 'e.vance@xyzestates.com',
      phone: '+1 (310) 555-0192',
      bio: 'Elena specializes in high-net-worth acquisitions along prime coastlines. Her discrete negotiation style has secured some of the most prominent transactions in Monaco and Southern California.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800',
      listingsCount: 4
    },
    {
      id: 'julian-sterling',
      name: 'Julian Sterling',
      role: 'Managing Director & Architectural Specialist',
      region: 'North America & Alps',
      filterRegion: 'North America',
      offices: 'Aspen / New York',
      experience: '15+ Years',
      specialties: ['Brutalist Lofts', 'Alpine Chalets', 'Ultra-Modern Penthouses'],
      email: 'j.sterling@xyzestates.com',
      phone: '+1 (970) 555-0143',
      bio: 'With a background in architectural design, Julian guides clients in discovering structurally significant estates. He leads our Aspen and New York custom development divisions.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800',
      listingsCount: 5
    },
    {
      id: 'sophia-laurent',
      name: 'Sophia Laurent',
      role: 'Director of European Heritage Estates',
      region: 'Europe',
      filterRegion: 'Europe',
      offices: 'London / Zurich',
      experience: '12+ Years',
      specialties: ['Historic Castles', 'Gothic Modern Manors', 'Vineyards'],
      email: 's.laurent@xyzestates.com',
      phone: '+44 20 7946 0882',
      bio: 'Sophia is the leading authority on classical European estates. She consults with heritage restoration trusts and represents families in the acquisition of historic castles and vineyards.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800',
      listingsCount: 2
    },
    {
      id: 'marcus-thorn',
      name: 'Marcus Thorn',
      role: 'Senior Associate of Sky Penthouses',
      region: 'Asia-Pacific & Americas',
      filterRegion: 'Asia-Pacific',
      offices: 'New York / Tokyo',
      experience: '10+ Years',
      specialties: ['Sky Penthouses', 'Urban Loft Conversions', 'Helipad Access Properties'],
      email: 'm.thorn@xyzestates.com',
      phone: '+1 (212) 555-0177',
      bio: 'Marcus manages vertical luxury portfolios. Based between Manhattan and Tokyo, his clientele includes tech founders, institutional funds, and international business leaders looking for skyline crowns.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600&h=800',
      listingsCount: 1
    }
  ]

  const filteredAdvisors = activeFilter === 'All Regions'
    ? advisors
    : advisors.filter(advisor => advisor.filterRegion === activeFilter)

  const handleOpenBooking = (advisor) => {
    setSelectedAdvisor(advisor)
    setShowModal(true)
  }

  const handleModalSubmit = (e) => {
    e.preventDefault()
    if (!bookingDate || !bookingTime) return

    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
    const formattedDate = new Date(bookingDate).toLocaleDateString('en-US', dateOptions)

    const newAppointment = {
      id: 'book_' + Date.now(),
      propertyName: `Advisory Session with ${selectedAdvisor.name}`,
      location: selectedAdvisor.offices,
      date: formattedDate,
      time: bookingTime,
      type: bookingType,
      visitorName: 'Alexander Vance',
      email: 'a.vance@xyzestates.com'
    }

    dispatch(addBooking(newAppointment))
    setIsBooked(true)

    setTimeout(() => {
      setIsBooked(false)
      setShowModal(false)
      setBookingDate('')
      setSelectedAdvisor(null)
    }, 3000)
  }

  return (
    <div className="overflow-hidden min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative h-[45vh] sm:h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.35]"
            alt="Luxury gallery library architecture"
            src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200&h=800"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0d0d0d]"></div>
        </div>
        <div className="relative z-10 text-center px-6 pt-16">
          <p className="font-body text-xs font-semibold tracking-widest text-primary uppercase mb-3">
            Elite Representation
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-on-background mb-4">
            Our Advisors
          </h1>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl mx-auto italic leading-relaxed">
            Curators of exceptional lifestyles. Meet our world-class team of luxury real estate experts.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop mt-12 text-center">
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-body text-xs font-semibold tracking-widest uppercase transition-all duration-300 border ${
                activeFilter === filter
                  ? 'bg-primary text-on-primary border-primary gold-glow'
                  : 'bg-surface-container-high/40 text-on-surface-variant border-white/5 hover:border-primary/40 hover:text-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Advisors Grid */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-16 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredAdvisors.map((advisor) => (
            <GlassCard
              key={advisor.id}
              className="p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start relative overflow-hidden"
              hoverEffect={true}
            >
              {/* Left Side: Photo with Gold Frame Accent */}
              <div className="w-full md:w-2/5 aspect-[3/4] rounded-lg overflow-hidden relative border border-white/10 group-hover:border-primary/40 transition-colors">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  src={advisor.image}
                  alt={advisor.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
              </div>

              {/* Right Side: Credentials & Bio */}
              <div className="w-full md:w-3/5 space-y-4">
                <div>
                  <h2 className="font-display text-2xl text-on-surface font-semibold tracking-tight">
                    {advisor.name}
                  </h2>
                  <p className="font-body text-xs text-primary font-medium tracking-wide mt-1">
                    {advisor.role}
                  </p>
                </div>

                <p className="font-body text-sm text-on-surface-variant leading-relaxed italic">
                  "{advisor.bio}"
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-4 border-t border-white/5 pt-4 text-xs font-body">
                  <div className="space-y-1">
                    <span className="text-on-surface-variant/60 block uppercase text-[9px] tracking-wider">Regions</span>
                    <span className="text-on-surface flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      {advisor.region}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-on-surface-variant/60 block uppercase text-[9px] tracking-wider">Offices</span>
                    <span className="text-on-surface flex items-center gap-1.5 font-medium">
                      <Briefcase className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      {advisor.offices}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-on-surface-variant/60 block uppercase text-[9px] tracking-wider">Experience</span>
                    <span className="text-on-surface flex items-center gap-1.5 font-medium">
                      <Award className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      {advisor.experience}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-on-surface-variant/60 block uppercase text-[9px] tracking-wider">Managed Portfolio</span>
                    <span className="text-on-surface font-semibold text-primary">
                      {advisor.listingsCount} Properties
                    </span>
                  </div>
                </div>

                {/* Specialties Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {advisor.specialties.map((spec, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-on-surface-variant/80 font-body uppercase tracking-wider"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white/5">
                  <button
                    onClick={() => handleOpenBooking(advisor)}
                    className="flex-grow bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-body text-[10px] font-bold tracking-widest uppercase py-3.5 rounded transition-all duration-300 gold-glow flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Book Consultation
                  </button>
                  <a
                    href={`mailto:${advisor.email}`}
                    className="px-4 border border-white/10 hover:border-primary hover:text-primary rounded text-on-surface-variant transition-colors flex items-center justify-center"
                    title="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${advisor.phone}`}
                    className="px-4 border border-white/10 hover:border-primary hover:text-primary rounded text-on-surface-variant transition-colors flex items-center justify-center"
                    title="Call Advisor"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Corporate Division Call to Action */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-12 text-center">
        <GlassCard className="p-8 md:p-12 relative overflow-hidden" hoverEffect={false}>
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-display text-2xl md:text-4xl text-on-surface font-light">
              Looking for a custom portfolio curator?
            </h2>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-xl mx-auto">
              Our bespoke concierge division matches you with the ideal advisory representation based on asset class, geographic target, and transaction criteria.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-transparent border border-primary hover:bg-primary hover:text-on-primary text-primary px-8 py-4 rounded-lg font-body text-xs font-bold tracking-widest uppercase transition-all duration-300 gold-glow-hover"
              >
                Inquire With Concierge <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {showModal && selectedAdvisor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-surface-container-low border border-white/10 rounded-xl overflow-hidden shadow-2xl z-10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30"></div>
              
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 md:p-8">
                {isBooked ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary text-primary flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(242,202,80,0.15)]">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl text-primary font-semibold">Consultation Secured</h3>
                    <p className="font-body text-xs text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                      Your session with <strong>{selectedAdvisor.name}</strong> is reserved. A representative will contact you to confirm credentials and connection links.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleModalSubmit} className="space-y-6 text-left">
                    <div>
                      <h3 className="font-display text-xl text-on-surface font-semibold">Bespoke Session</h3>
                      <p className="font-body text-[11px] text-on-surface-variant mt-1">
                        Schedule a private advisory consultation with <strong>{selectedAdvisor.name}</strong>.
                      </p>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                      {/* Date */}
                      <div className="space-y-1.5">
                        <label className="block font-body text-[10px] font-bold text-primary tracking-wider uppercase">
                          Target Date *
                        </label>
                        <input
                          required
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-surface-container-high border border-white/5 rounded px-3.5 py-2.5 outline-none font-body text-xs text-on-surface focus:border-primary/50 transition-colors"
                        />
                      </div>

                      {/* Time */}
                      <div className="space-y-1.5">
                        <label className="block font-body text-[10px] font-bold text-primary tracking-wider uppercase">
                          Preferable Time Slot *
                        </label>
                        <select
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 outline-none font-body text-xs text-on-surface focus:border-primary/50 transition-colors"
                        >
                          <option>09:00 AM</option>
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>01:00 PM</option>
                          <option>02:00 PM</option>
                          <option>03:00 PM</option>
                          <option>04:00 PM</option>
                        </select>
                      </div>

                      {/* Consultation Type */}
                      <div className="space-y-1.5">
                        <label className="block font-body text-[10px] font-bold text-primary tracking-wider uppercase">
                          Consultation Nature
                        </label>
                        <select
                          value={bookingType}
                          onChange={(e) => setBookingType(e.target.value)}
                          className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 outline-none font-body text-xs text-on-surface focus:border-primary/50 transition-colors"
                        >
                          <option>Private Advisory Consultation</option>
                          <option>Asset Liquidation Presentation</option>
                          <option>Bespoke Acquisition Portfolio Review</option>
                          <option>Global Office Representation Request</option>
                        </select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-body text-[10px] font-bold tracking-widest uppercase py-4 rounded transition-transform active:scale-[0.98] gold-glow shadow-xl shadow-primary/10"
                    >
                      CONFIRM RESERVATION
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
