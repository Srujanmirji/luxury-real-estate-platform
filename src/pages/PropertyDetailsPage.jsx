import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toggleFavorite } from '../store/listingsSlice'
import { addBooking } from '../store/bookingsSlice'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bed,
  Bath,
  Maximize2,
  Trees,
  MapPin,
  PlayCircle,
  Compass,
  Phone,
  Mail,
  ChevronRight,
  Plus,
  Minus,
  Navigation,
  Check,
  Heart,
  Calendar
} from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function PropertyDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const properties = useSelector((state) => state.listings.items)
  const favorites = useSelector((state) => state.listings.favorites)

  const property = properties.find((item) => item.id === id)

  // Inquiry form states
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState('General Interest')
  const [message, setMessage] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Map states
  const [zoomLevel, setZoomLevel] = useState(3)
  const [markerHovered, setMarkerHovered] = useState(false)

  if (!property) {
    return (
      <div className="pt-32 pb-20 text-center space-y-6">
        <p className="text-on-surface-variant font-medium">Estate not found in our portfolio.</p>
        <button
          onClick={() => navigate('/listings')}
          className="bg-primary text-on-primary px-8 py-3 rounded-full font-body text-xs font-bold uppercase tracking-widest"
        >
          Return to Listings
        </button>
      </div>
    )
  }

  const isFavorite = favorites.includes(property.id)

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val)
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    if (!fullName || !email || !agreed) {
      alert('Please fill out all required fields and accept terms.')
      return
    }

    // Success response
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      // reset form
      setFullName('')
      setEmail('')
      setPhone('')
      setMessage('')
    }, 4000)
  }

  // Specialist profiles data
  const advisorsData = {
    'julian-sterling': {
      name: 'Julian Sterling',
      role: 'Senior Partner',
      phone: '+1 (310) 555-0101',
      email: 'j.sterling@xyzestates.com',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0jFRkNTDzgbcdXlzjLR-zi252xwz1OzMgUDKFSwafzdwEp6_8kU0SmBLmBAKaC3mKDar2-cPG8BmmdRjurZcRNkcZtvOflyi3ki67AEHvqDUTt7kMDA5u04EbtvoBcbRYfzKMZoaZ_3Lemzb2ed9IqK9Sk2ufvQcZpbSnw9Lrn-jFy5jBF4a_XgRPw5D0j8RdHgfZo6JYyAJt0N7fjlFPJxONGDUJsaD-HztsjGtQkYKAae9fIXQ8bENLQBn6vpf-Ku3mmx_tdWj1'
    },
    'elena-vance': {
      name: 'Elena Vance',
      role: 'Estate Advisor',
      phone: '+1 (310) 555-0102',
      email: 'e.vance@xyzestates.com',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD18GiFXnjT85txVY73H-fGfchhy0fKXg9uc6_4EYMHFygHw6VdghC1Q4OUZbHii_54aV9hw1Fisew8Cy2EE3DULJEgBWXdzTkmU7xnw6QIDUJKRFAHVONl2litk3nghTlPNF5q_27dCs_QPesqRWJYqawMiMZ82j8wXu2vm35Xu4tAAfh7a-eMsWv3TjPQEUKzp4qbzxlpRyC1bFgDyj4Mc7GTaE4UUIx8SWzW5pCjfdIHlD5_Jc9NFjvkBIMavFwQAyZfBYfBQw6N'
    }
  }

  return (
    <div className="overflow-hidden">
      
      {/* Hero Gallery Section */}
      <section className="relative h-[70vh] sm:h-[80vh] w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${property.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent" />
        
        {/* Floating actions */}
        <div className="absolute top-24 right-6 flex gap-3 z-10">
          <button
            onClick={() => dispatch(toggleFavorite(property.id))}
            className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-primary transition-all duration-300 hover:scale-110 border border-white/10"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-primary text-primary' : 'text-on-surface'}`} />
          </button>
        </div>

        {/* Hero Meta Info */}
        <div className="absolute bottom-10 left-6 md:left-margin-desktop right-6 md:right-margin-desktop flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
          <div className="max-w-2xl">
            <span className="font-body text-[10px] font-bold text-primary tracking-[0.3em] uppercase mb-3 block">
              {property.location}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-on-surface leading-none mb-4">
              {property.title}
            </h1>
            <p className="font-body text-sm text-on-surface-variant max-w-xl leading-relaxed">
              An architectural masterpiece nestled in the hills, offering unparalleled vistas and
              absolute privacy for the discerning individual.
            </p>
          </div>
          <div className="flex flex-col gap-4 items-start md:items-end w-full md:w-auto">
            <div className="text-left md:text-right">
              <span className="font-body text-[10px] font-semibold text-on-surface-variant tracking-wider uppercase block mb-1">
                OFFERED AT
              </span>
              <span className="font-display text-3xl sm:text-5xl text-primary font-bold">
                {formatPrice(property.price)}
              </span>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-on-primary font-body text-xs font-semibold tracking-widest uppercase transition-all duration-500 rounded-lg group">
              <PlayCircle className="w-5 h-5 text-primary group-hover:text-on-primary transition-colors" />
              VIRTUAL TOUR
            </button>
          </div>
        </div>
      </section>

      {/* Specs Grid */}
      <section className="px-6 md:px-margin-desktop py-12 max-w-container-max mx-auto text-left">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          <GlassCard className="p-6 flex flex-col items-center justify-center text-center py-10" hoverEffect={false}>
            <Bed className="w-8 h-8 text-primary mb-3" />
            <span className="font-display text-3xl font-bold block">{property.beds}</span>
            <span className="font-body text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">
              Bedrooms
            </span>
          </GlassCard>
          <GlassCard className="p-6 flex flex-col items-center justify-center text-center py-10" hoverEffect={false}>
            <Bath className="w-8 h-8 text-primary mb-3" />
            <span className="font-display text-3xl font-bold block">{property.baths}</span>
            <span className="font-body text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">
              Bathrooms
            </span>
          </GlassCard>
          <GlassCard className="p-6 flex flex-col items-center justify-center text-center py-10" hoverEffect={false}>
            <Maximize2 className="w-8 h-8 text-primary mb-3" />
            <span className="font-display text-3xl font-bold block">{property.sqft.toLocaleString()}</span>
            <span className="font-body text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">
              Sq Ft
            </span>
          </GlassCard>
          <GlassCard className="p-6 flex flex-col items-center justify-center text-center py-10" hoverEffect={false}>
            <Trees className="w-8 h-8 text-primary mb-3" />
            <span className="font-display text-3xl font-bold block">{property.acres}</span>
            <span className="font-body text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">
              Acres
            </span>
          </GlassCard>
        </div>
      </section>

      {/* Description & Specifications */}
      <section className="px-6 md:px-margin-desktop py-12 max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 text-left">
        <div className="lg:col-span-12">
          <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-6">Refined Living</h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-12 max-w-4xl">
            {property.desc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <h3 className="font-body text-xs font-semibold text-primary tracking-widest uppercase border-b border-outline-variant/30 pb-2">
                Amenities
              </h3>
              <ul className="space-y-3.5 font-body text-sm text-on-surface-variant">
                {property.amenities.map((amenity, index) => (
                  <li key={index} className="flex items-center gap-3 capitalize">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" /> {amenity}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-body text-xs font-semibold text-primary tracking-widest uppercase border-b border-outline-variant/30 pb-2">
                Spec Details
              </h3>
              <ul className="space-y-3.5 font-body text-sm text-on-surface-variant">
                <li className="flex justify-between">
                  <span>Address</span>
                  <span className="text-on-surface font-semibold text-right text-xs max-w-[180px]">{property.address}</span>
                </li>
                <li className="flex justify-between">
                  <span>Views</span>
                  <span className="text-on-surface font-semibold text-right text-xs max-w-[180px]">{property.views}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Estate Location (Enhanced Custom topomap mockup using SVG) */}
      <section className="relative w-full h-[600px] bg-[#121212] overflow-hidden border-y border-outline-variant/20">
        <div className="absolute inset-0 map-pattern opacity-60" />
        
        {/* SVG Topographical lines background */}
        <svg className="absolute inset-0 w-full h-full opacity-20 text-primary pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50%" cy="50%" r={100 * zoomLevel} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="50%" cy="50%" r={200 * zoomLevel} fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="50%" cy="50%" r={320 * zoomLevel} fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M 0 300 Q 350 100 700 300 T 1400 300" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M 0 400 Q 250 200 600 400 T 1400 400" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>

        {/* Custom Glowing Gold Marker */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
          onMouseEnter={() => setMarkerHovered(true)}
          onMouseLeave={() => setMarkerHovered(false)}
        >
          <div className="relative flex items-center justify-center">
            {/* Ping effect */}
            <motion.div
              animate={{ scale: [1, 2.5, 1], opacity: [0.1, 0.4, 0.1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute w-24 h-24 rounded-full bg-primary/20"
            />
            <motion.div
              animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0.6, 0.2] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              className="absolute w-12 h-12 rounded-full bg-primary/10"
            />
            {/* Real marker pin */}
            <div className="w-10 h-10 bg-primary rounded-full border-2 border-background flex items-center justify-center shadow-[0_0_30px_rgba(242,202,80,0.5)] transition-transform duration-300 hover:scale-115">
              <MapPin className="w-5 h-5 text-on-primary fill-on-primary" />
            </div>

            {/* Hover Tooltip Card */}
            <AnimatePresence>
              {(markerHovered || zoomLevel > 3) && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute bottom-full mb-4 w-60 bg-surface border border-primary/25 p-4 rounded-xl shadow-2xl z-30"
                >
                  <p className="font-body text-[9px] font-bold text-primary tracking-widest uppercase mb-1">
                    ESTATE SITE
                  </p>
                  <h4 className="font-display text-sm text-on-surface font-semibold">{property.title}</h4>
                  <p className="font-body text-[10px] text-on-surface-variant leading-tight mt-1">
                    {property.address}
                  </p>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-surface border-r border-b border-primary/20 rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Location UI Side Overlay */}
        <div className="absolute top-8 left-6 md:left-margin-desktop z-30 text-left">
          <GlassCard className="p-6 max-w-sm rounded-2xl shadow-2xl backdrop-blur-2xl" hoverEffect={false}>
            <h3 className="font-display text-2xl text-primary mb-3">Location</h3>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-6">
              Apex positioning providing privacy and dramatic {property.views.toLowerCase()}.
            </p>
            <div className="space-y-3 font-body text-xs font-semibold tracking-wider">
              <a href="#" className="flex items-center gap-3 hover:text-primary transition-colors text-on-surface">
                <Compass className="w-4 h-4 text-primary" /> EXPLORE NEIGHBORHOOD
              </a>
            </div>
          </GlassCard>
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-8 right-6 md:right-margin-desktop z-30 flex flex-col gap-3">
          <div className="flex flex-col bg-surface border border-white/10 rounded-full overflow-hidden shadow-2xl">
            <button
              onClick={() => setZoomLevel(Math.min(zoomLevel + 1, 5))}
              className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <div className="h-px w-5 mx-auto bg-white/10" />
            <button
              onClick={() => setZoomLevel(Math.max(zoomLevel - 1, 1))}
              className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/5 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => setZoomLevel(3)}
            className="w-10 h-10 bg-surface border border-white/10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary shadow-2xl transition-colors"
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Connect Specialists Section */}
      <section className="bg-surface-container-low/30 py-24 px-6 md:px-margin-desktop text-left">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Advisors list */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <span className="font-body text-xs font-bold text-primary tracking-[0.2em] mb-3 block uppercase">
                  Expert Guidance
                </span>
                <h2 className="font-display text-3xl md:text-5xl leading-tight mb-4">
                  Connect with our Specialists
                </h2>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Our dedicated advisors offer bespoke representation for the world's most discerning collectors of architectural excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {property.advisors.map((advKey) => {
                  const advisor = advisorsData[advKey]
                  if (!advisor) return null
                  return (
                    <div key={advKey} className="group">
                      <Link to="/advisors" className="block">
                        <div className="relative mb-4 overflow-hidden aspect-[4/5] rounded-xl border border-white/5 grayscale hover:grayscale-0 transition-all duration-700">
                          <img
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            src={advisor.image}
                            alt={advisor.name}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                        </div>
                      </Link>
                      <Link to="/advisors" className="hover:text-primary transition-colors">
                        <h4 className="font-display text-lg text-on-surface">{advisor.name}</h4>
                      </Link>
                      <p className="font-body text-[9px] font-bold text-primary tracking-widest uppercase mt-0.5">
                        {advisor.role}
                      </p>
                      <div className="space-y-1.5 text-xs text-on-surface-variant mt-4 font-body">
                        <a href={`tel:${advisor.phone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                          <Phone className="w-3.5 h-3.5" /> {advisor.phone}
                        </a>
                        <a href={`mailto:${advisor.email}`} className="flex items-center gap-2 hover:text-primary transition-colors break-all">
                          <Mail className="w-3.5 h-3.5" /> {advisor.email}
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Secure inquiry form */}
            <div className="lg:col-span-7 w-full">
              <GlassCard className="p-8 sm:p-12 relative overflow-hidden" hoverEffect={false}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
                <h3 className="font-display text-2xl md:text-3xl text-on-surface mb-8">Secure Inquiry</h3>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary flex items-center justify-center text-primary shadow-[0_0_20px_rgba(242,202,80,0.15)]">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="font-display text-xl text-primary font-semibold">Private Briefing Requested</h4>
                    <p className="font-body text-xs text-on-surface-variant max-w-sm">
                      Our private concierge is compiling the portfolio documents for {property.title}.
                      We will reach out to you within the hour.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                    <div className="flex flex-col text-left">
                      <label className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary focus:ring-0 outline-none py-2 text-on-surface font-body text-sm placeholder:text-on-surface-variant/35"
                        placeholder="Alexander Thorne"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <label className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary focus:ring-0 outline-none py-2 text-on-surface font-body text-sm placeholder:text-on-surface-variant/35"
                        placeholder="a.thorne@portfolio.com"
                        type="email"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <label className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary focus:ring-0 outline-none py-2 text-on-surface font-body text-sm placeholder:text-on-surface-variant/35"
                        placeholder="+1 (310) 555-0100"
                        type="tel"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <label className="font-body text-[10px] text-primary uppercase tracking-wider mb-2">
                        Interest Level
                      </label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary focus:ring-0 outline-none py-2 text-on-surface font-body text-sm cursor-pointer"
                      >
                        <option className="bg-surface">General Interest</option>
                        <option className="bg-surface">Scheduling a Viewing</option>
                        <option className="bg-surface">Submitting an Offer</option>
                        <option className="bg-surface">Portfolio Inquiry</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2 flex flex-col text-left">
                      <label className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider mb-2">
                        Confidential Message
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary focus:ring-0 outline-none py-2 text-on-surface font-body text-sm resize-none placeholder:text-on-surface-variant/35"
                        placeholder="Document delivery preferences or visit requests..."
                        rows={3}
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-start gap-3 mt-2">
                      <input
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="rounded-sm bg-transparent border-primary/50 text-primary focus:ring-primary h-4 w-4 cursor-pointer mt-0.5"
                        type="checkbox"
                        id="confidential-agree"
                      />
                      <label htmlFor="confidential-agree" className="font-body text-[11px] text-on-surface-variant leading-relaxed select-none cursor-pointer">
                        I agree to the <a href="#" className="text-primary underline">terms of private showing representation</a> and acknowledge the confidentiality protocol.
                      </label>
                    </div>
                    <div className="sm:col-span-2 pt-4">
                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container py-4 font-body text-xs font-bold tracking-widest uppercase rounded-lg transition-transform duration-300 active:scale-98 gold-glow shadow-xl shadow-primary/10"
                      >
                        REQUEST PRIVATE BRIEFING
                      </button>
                    </div>
                  </form>
                )}
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button (Concierge Calendar Booking shortcut) */}
      <button
        onClick={() => navigate('/schedule', { state: { propertyId: property.id } })}
        className="fixed bottom-8 right-6 md:right-8 z-40 bg-primary text-on-primary flex items-center gap-2.5 px-6 py-4 rounded-full font-body text-xs font-bold tracking-widest uppercase shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-300 gold-glow"
      >
        <Calendar className="w-4.5 h-4.5 text-on-primary" />
        SCHEDULE VISIT
      </button>
    </div>
  )
}
