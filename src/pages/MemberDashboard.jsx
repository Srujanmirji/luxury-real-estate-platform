import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toggleFavorite } from '../store/listingsSlice'
import {
  toggleBiometrics,
  toggleWeeklyReports,
  clearActivities
} from '../store/userSlice'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Heart,
  Calendar,
  User,
  Settings,
  Shield,
  Activity,
  BedDouble,
  Bath,
  Maximize2,
  PhoneCall,
  CheckCircle,
  Clock,
  MapPin
} from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function MemberDashboard() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const properties = useSelector((state) => state.listings.items)
  const favorites = useSelector((state) => state.listings.favorites)
  const currentUser = useSelector((state) => state.user.currentUser)
  const activities = useSelector((state) => state.user.activities)
  const bookings = useSelector((state) => state.bookings.bookings)

  // Filter saved properties
  const savedProperties = properties.filter((item) => favorites.includes(item.id))

  // Recommended properties (not in favorites, limit to 3)
  const recommendedProperties = properties
    .filter((item) => !favorites.includes(item.id))
    .slice(0, 3)

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val)
  }

  const handleRemoveFavorite = (id, e) => {
    e.stopPropagation()
    dispatch(toggleFavorite(id))
  }

  return (
    <div className="pt-28 pb-20 px-6 md:px-margin-desktop max-w-container-max mx-auto text-left min-h-screen">
      <div className="flex flex-col lg:flex-row gap-gutter">
        
        {/* Left Side Navigation Sidebar */}
        <aside className="lg:w-64 flex flex-col gap-8 lg:sticky lg:top-28 h-fit">
          <div className="flex flex-col gap-2 font-body text-xs font-semibold tracking-wider uppercase">
            <LinkButton active={true}>
              <LayoutDashboard className="w-4.5 h-4.5 text-primary" />
              <span>Dashboard</span>
            </LinkButton>
            <LinkButton active={false} onClick={() => navigate('/listings')}>
              <Heart className="w-4.5 h-4.5" />
              <span>Saved Properties</span>
            </LinkButton>
            <LinkButton active={false} onClick={() => navigate('/schedule')}>
              <Calendar className="w-4.5 h-4.5" />
              <span>Bookings</span>
            </LinkButton>
          </div>

          {/* Concierge details */}
          <GlassCard className="p-6 text-left gold-gradient-border" hoverEffect={false}>
            <p className="font-body text-[10px] font-bold text-primary tracking-widest uppercase mb-2">
              Concierge Access
            </p>
            <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
              Your private advisor is available 24/7 for tailored representation.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="w-full py-2.5 bg-primary text-on-primary hover:opacity-90 font-body text-xs font-bold tracking-widest uppercase rounded transition-opacity flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Contact Advisor
            </button>
          </GlassCard>
        </aside>

        {/* Right Main Dashboard Canvas */}
        <main className="flex-1 space-y-12">
          
          {/* Header Portal Intro */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-white/5">
            <div>
              <h1 className="font-display text-4xl text-on-surface mb-2">Private Portfolio</h1>
              <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                Welcome back, <strong className="text-on-surface">{currentUser.name}</strong>. Manage your scheduled viewings and saved favorites.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-full border border-white/5 text-xs text-on-surface font-semibold">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Accreditation: <strong className="text-primary">{currentUser.verificationLevel}</strong></span>
            </div>
          </header>

          {/* Scheduled Private Showings (Active Bookings) */}
          {bookings.length > 0 && (
            <section className="space-y-6">
              <h2 className="font-display text-2xl text-on-surface">Scheduled Private Showings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bookings.map((booking) => (
                  <GlassCard key={booking.id} className="p-6 relative overflow-hidden flex flex-col justify-between border-primary/20" hoverEffect={false}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h3 className="font-display text-lg text-primary">{booking.propertyName}</h3>
                          <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-primary" /> {booking.location}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-500 font-body text-[9px] font-bold uppercase tracking-wider rounded">
                          Confirmed
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-6 border-t border-white/5 pt-4 text-xs font-body text-on-surface font-semibold">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-primary" /> {booking.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary" /> {booking.time}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </section>
          )}

          {/* Saved Properties Grid */}
          <section className="space-y-6">
            <h2 className="font-display text-2xl text-on-surface">Saved Estates</h2>
            {savedProperties.length === 0 ? (
              <div className="text-center py-16 bg-surface-container-low/20 rounded-xl border border-white/5 space-y-4">
                <p className="text-on-surface-variant text-sm font-medium">You have not bookmarked any private listings yet.</p>
                <button
                  onClick={() => navigate('/listings')}
                  className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-body text-xs font-bold uppercase tracking-widest"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {savedProperties.map((prop) => (
                  <GlassCard
                    key={prop.id}
                    onClick={() => navigate(`/property/${prop.id}`)}
                    className="group overflow-hidden flex flex-col h-full cursor-pointer"
                  >
                    <div className="relative h-48 overflow-hidden bg-surface-container">
                      <img
                        className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                        src={prop.image}
                        alt={prop.title}
                      />
                      <div className="absolute top-3 right-3 flex gap-2">
                        <button
                          onClick={(e) => handleRemoveFavorite(prop.id, e)}
                          className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-primary border border-white/10 hover:scale-105 active:scale-95"
                        >
                          <Heart className="w-4 h-4 fill-primary text-primary" />
                        </button>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between text-left">
                      <div>
                        <div className="flex justify-between items-start gap-3">
                          <h3 className="font-display text-lg text-on-surface group-hover:text-primary transition-colors">
                            {prop.title}
                          </h3>
                          <span className="text-primary font-display font-bold text-sm sm:text-base">
                            {formatPrice(prop.price)}
                          </span>
                        </div>
                        <p className="text-on-surface-variant font-body text-[10px] uppercase mt-0.5 tracking-wider font-medium">
                          {prop.location}
                        </p>
                      </div>
                      
                      <div className="flex justify-between border-t border-white/5 pt-4 mt-6 text-on-surface-variant font-body text-[10px] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-primary" /> {prop.beds} Beds
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-primary" /> {prop.baths} Baths
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-primary" /> {prop.sqft.toLocaleString()} Sqft
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
          </section>

          {/* Recommended listings */}
          <section className="space-y-6">
            <div className="flex justify-between items-end">
              <h2 className="font-display text-2xl text-on-surface font-semibold">Recommended for You</h2>
              <button
                onClick={() => navigate('/listings')}
                className="text-primary font-body text-xs font-semibold border-b border-primary/20 hover:border-primary pb-0.5 transition-colors uppercase tracking-wider"
              >
                View Catalog
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedProperties.map((prop) => (
                <div
                  key={prop.id}
                  onClick={() => navigate(`/property/${prop.id}`)}
                  className="glass-panel p-4 rounded-xl flex gap-4 items-center cursor-pointer hover:bg-surface-container-high/60 transition-colors"
                >
                  <img
                    className="w-20 h-20 rounded-lg object-cover bg-surface-container"
                    src={prop.image}
                    alt={prop.title}
                  />
                  <div className="text-left font-body">
                    <h4 className="text-xs font-bold text-on-surface tracking-wide uppercase line-clamp-1">
                      {prop.title}
                    </h4>
                    <p className="text-[10px] text-on-surface-variant mt-0.5">
                      {prop.sqft.toLocaleString()} sqft • {prop.location.split(',')[0]}
                    </p>
                    <p className="text-primary font-bold text-xs mt-2">{formatPrice(prop.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Settings & Activity Logs */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter items-start">
            
            {/* Preferences settings */}
            <div className="md:col-span-2">
              <GlassCard className="p-8" hoverEffect={false}>
                <h3 className="font-display text-xl text-on-surface mb-6">Profile Settings</h3>
                <div className="space-y-4">
                  {/* Identity Check */}
                  <div className="flex justify-between items-center py-4 border-b border-white/5">
                    <div>
                      <p className="font-body text-xs font-bold text-primary uppercase tracking-wider">
                        Identity Verification
                      </p>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                        Verification status: Accredited HNW Investor
                      </p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500 fill-green-500/10" />
                  </div>

                  {/* Biometric toggle */}
                  <div className="flex justify-between items-center py-4 border-b border-white/5">
                    <div>
                      <p className="font-body text-xs font-bold text-on-surface uppercase tracking-wider">
                        Biometric Authentication
                      </p>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                        Enforce thumbprint/face-scan checks for contract access
                      </p>
                    </div>
                    <button
                      onClick={() => dispatch(toggleBiometrics())}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                        currentUser.biometricActive ? 'bg-primary' : 'bg-surface-variant'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-surface shadow-md transition-all duration-300 ${
                          currentUser.biometricActive ? 'right-1' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Reports toggle */}
                  <div className="flex justify-between items-center py-4">
                    <div>
                      <p className="font-body text-xs font-bold text-on-surface uppercase tracking-wider">
                        Market Report Deliveries
                      </p>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                        Receive off-market listings summaries and market intelligence weekly
                      </p>
                    </div>
                    <button
                      onClick={() => dispatch(toggleWeeklyReports())}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                        currentUser.weeklyMarketReports ? 'bg-primary' : 'bg-surface-variant'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-surface shadow-md transition-all duration-300 ${
                          currentUser.weeklyMarketReports ? 'right-1' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Recent activity list */}
            <div>
              <GlassCard className="p-8 flex flex-col justify-between h-full" hoverEffect={false}>
                <div>
                  <h3 className="font-body text-xs font-bold text-primary tracking-widest uppercase mb-6">
                    Recent Activity
                  </h3>
                  <ul className="space-y-6 text-xs">
                    {activities.map((act) => (
                      <li key={act.id} className="flex gap-3 items-start text-left">
                        <div
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            act.highlight ? 'bg-primary' : 'bg-on-surface-variant/30'
                          }`}
                        />
                        <div>
                          <p className={`font-body ${act.highlight ? 'text-on-surface font-semibold' : 'text-on-surface-variant'}`}>
                            {act.text}
                          </p>
                          <p className="text-[10px] text-outline mt-0.5 font-medium">{act.time}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => dispatch(clearActivities())}
                  className="w-full mt-8 py-3 border border-outline-variant/30 text-on-surface hover:bg-white/5 font-body text-xs font-bold tracking-widest uppercase rounded-lg transition-colors"
                >
                  Clear History
                </button>
              </GlassCard>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

function LinkButton({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
        active
          ? 'text-primary bg-primary/5 border-b-2 border-primary font-bold'
          : 'text-on-surface-variant hover:text-primary'
      }`}
    >
      {children}
    </button>
  )
}
