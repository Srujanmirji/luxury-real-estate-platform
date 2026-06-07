import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addBooking } from '../store/bookingsSlice'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckCircle, Clock } from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function SchedulePage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const routerLocation = useLocation()
  
  const properties = useSelector((state) => state.listings.items)
  const currentUser = useSelector((state) => state.user.currentUser)

  // Determine preset property (from router state)
  const presetId = routerLocation.state?.propertyId || properties[0]?.id
  const [selectedPropertyId, setSelectedPropertyId] = useState(presetId)
  
  const selectedProperty = properties.find(p => p.id === selectedPropertyId) || properties[0]

  // Booking states
  const [selectedDay, setSelectedDay] = useState(6) // default preset to 6th of October
  const [selectedTime, setSelectedTime] = useState('09:00 AM')
  const [showSuccess, setShowSuccess] = useState(false)

  // Calendar parameters
  const currentMonth = 'October 2026' // updated to match context
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1)
  const startOffset = Array.from({ length: 5 }, (_, i) => i) // Mon-Fri offset to start calendar grid on Sat

  const timeSlots = [
    { time: '09:00 AM', status: 'available' },
    { time: '11:30 AM', status: 'available' },
    { time: '02:00 PM', status: 'available' },
    { time: '04:30 PM', status: 'available' },
    { time: '06:00 PM', status: 'booked' } // demo collision
  ]

  const handleBookingConfirm = () => {
    const bookingPayload = {
      propertyId: selectedProperty.id,
      propertyName: selectedProperty.title,
      location: selectedProperty.location,
      date: `October ${selectedDay.toString().padStart(2, '0')}, 2026`,
      time: selectedTime,
      visitorName: currentUser.name,
      email: currentUser.email,
      phone: currentUser.phone,
      interest: 'Scheduling a Viewing',
      notes: 'Private booking requested online.'
    }

    dispatch(addBooking(bookingPayload))
    setShowSuccess(true)

    // Redirect to member portal after 3 seconds
    setTimeout(() => {
      setShowSuccess(false)
      navigate('/member')
    }, 3000)
  }

  return (
    <div className="pt-28 pb-20 px-6 md:px-margin-desktop max-w-container-max mx-auto text-left relative min-h-screen">
      {/* Intro */}
      <div className="mb-12">
        <span className="font-body text-xs font-bold text-primary mb-2 block tracking-[0.3em] uppercase">
          Private Showing
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface mb-4">
          Schedule Your Visit
        </h1>
        <p className="text-on-surface-variant max-w-2xl font-body text-sm sm:text-base leading-relaxed">
          Select a preferred date and time for a private tour of the estate. Our concierge will contact
          you shortly to confirm the appointment.
        </p>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        
        {/* Left column: Controls */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Property selector */}
          <div className="space-y-3">
            <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
              Select Estate
            </label>
            <select
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="w-full bg-surface-container border border-outline-variant/30 text-on-surface rounded-xl px-5 py-4 font-body text-sm outline-none focus:border-primary transition-colors cursor-pointer"
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id} className="bg-surface">
                  {p.title} - {p.location}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Calendar Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-xl sm:text-2xl text-on-surface">{currentMonth}</h2>
              <div className="flex gap-2">
                <button className="p-2 border border-outline-variant/30 hover:border-primary hover:text-primary transition-colors rounded">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="p-2 border border-outline-variant/30 hover:border-primary hover:text-primary transition-colors rounded">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Week days labels */}
            <div className="grid grid-cols-7 gap-2 mb-4 text-center font-body text-[10px] font-bold text-outline uppercase tracking-wider">
              <div>MON</div>
              <div>TUE</div>
              <div>WED</div>
              <div>THU</div>
              <div>FRI</div>
              <div className="text-primary">SAT</div>
              <div className="text-primary">SUN</div>
            </div>

            {/* Calendar Grid cells */}
            <div className="grid grid-cols-7 gap-2 text-center">
              {startOffset.map((_, i) => (
                <div key={`offset-${i}`} className="aspect-square flex items-center justify-center text-outline/25 text-xs">
                  {26 + i}
                </div>
              ))}
              {daysInMonth.map((day) => {
                const isSelected = selectedDay === day
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`aspect-square flex flex-col items-center justify-center rounded-lg text-xs font-semibold font-body border transition-all duration-300 ${
                      isSelected
                        ? 'bg-primary text-on-primary border-primary shadow-[0_0_20px_rgba(242,202,80,0.3)] font-bold'
                        : 'border-transparent text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    <span>{day}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Time Slot Picker */}
          <div className="space-y-4">
            <h3 className="font-body text-xs font-semibold text-on-surface tracking-widest uppercase">
              Available Time Slots
            </h3>
            <div className="flex flex-wrap gap-3">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot.time
                const isBooked = slot.status === 'booked'
                return (
                  <button
                    key={slot.time}
                    disabled={isBooked}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`px-6 py-3 rounded-lg border font-body text-xs tracking-wider uppercase transition-all duration-300 ${
                      isBooked
                        ? 'border-outline-variant/20 opacity-30 cursor-not-allowed text-outline'
                        : isSelected
                        ? 'bg-primary/20 border-primary text-primary font-bold shadow-[0_0_15px_rgba(242,202,80,0.1)]'
                        : 'border-outline-variant/40 text-on-surface hover:border-primary hover:text-primary'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {slot.time}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right column: Confirmation Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 w-full">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <h4 className="font-display text-xl text-on-surface pb-2 border-b border-white/5">
              Booking Summary
            </h4>

            {/* Small image block */}
            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden relative">
              <img
                className="w-full h-full object-cover"
                src={selectedProperty.image}
                alt={selectedProperty.title}
              />
              <span className="absolute top-3 left-3 bg-primary text-on-primary px-3 py-1 rounded text-[9px] font-bold tracking-widest uppercase">
                {selectedProperty.badge || 'EXCLUSIVE'}
              </span>
            </div>

            {/* Summary Details */}
            <div className="space-y-3.5 text-xs font-body border-b border-white/5 pb-6">
              <div>
                <p className="font-display text-lg text-primary">{selectedProperty.title}</p>
                <p className="text-on-surface-variant mt-0.5">{selectedProperty.location}</p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-outline uppercase font-semibold text-[10px] tracking-wider">Date</span>
                <span className="text-on-surface font-semibold">October {selectedDay.toString().padStart(2, '0')}, 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-outline uppercase font-semibold text-[10px] tracking-wider">Time</span>
                <span className="text-on-surface font-semibold">{selectedTime} (PDT)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-outline uppercase font-semibold text-[10px] tracking-wider">Visitor</span>
                <span className="text-on-surface font-semibold">{currentUser.name}</span>
              </div>
            </div>

            <button
              onClick={handleBookingConfirm}
              className="w-full bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container py-4 font-body text-xs font-bold tracking-widest uppercase rounded-lg transition-transform duration-300 hover:scale-[1.02] active:scale-98 shadow-xl shadow-primary/20 gold-glow"
            >
              CONFIRM BOOKING
            </button>
            <p className="text-[9px] text-outline text-center leading-relaxed tracking-wider uppercase font-semibold">
              By confirming, you agree to our terms of private showing and privacy protocols.
            </p>
          </div>
        </aside>
      </div>

      {/* Full screen success modal overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="glass-panel p-10 max-w-md rounded-2xl text-center space-y-6 border border-primary/20 relative"
            >
              <div className="w-16 h-16 bg-primary/10 border border-primary text-primary rounded-full flex items-center justify-center mx-auto shadow-[0_0_35px_rgba(242,202,80,0.2)]">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl text-primary font-semibold">Showing Reserved</h3>
              <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                Your private viewing for <strong className="text-on-surface">{selectedProperty.title}</strong> has been scheduled for{' '}
                <span className="text-primary font-semibold">
                  October {selectedDay}, 2026 at {selectedTime}
                </span>.
              </p>
              <p className="text-[10px] text-outline italic">
                Redirecting you to your Member Portal activity center...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
