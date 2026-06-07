import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

// Import Pages
import LandingPage from './pages/LandingPage'
import ListingsPage from './pages/ListingsPage'
import PropertyDetailsPage from './pages/PropertyDetailsPage'
import SchedulePage from './pages/SchedulePage'
import ContactPage from './pages/ContactPage'
import MemberDashboard from './pages/MemberDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AdvisorsPage from './pages/AdvisorsPage'
import LegalPage from './pages/LegalPage'

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-on-surface">
      <ScrollToTop />
      {/* Sticky Header Navbar */}
      <Navbar />

      {/* Main Pages Canvas with routing transitions */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <LandingPage />
                </PageWrapper>
              }
            />
            <Route
              path="/listings"
              element={
                <PageWrapper>
                  <ListingsPage />
                </PageWrapper>
              }
            />
            <Route
              path="/property/:id"
              element={
                <PageWrapper>
                  <PropertyDetailsPage />
                </PageWrapper>
              }
            />
            <Route
              path="/schedule"
              element={
                <PageWrapper>
                  <SchedulePage />
                </PageWrapper>
              }
            />
            <Route
              path="/contact"
              element={
                <PageWrapper>
                  <ContactPage />
                </PageWrapper>
              }
            />
            <Route
              path="/advisors"
              element={
                <PageWrapper>
                  <AdvisorsPage />
                </PageWrapper>
              }
            />
            <Route
              path="/legal"
              element={
                <PageWrapper>
                  <LegalPage />
                </PageWrapper>
              }
            />
            <Route
              path="/member"
              element={
                <PageWrapper>
                  <MemberDashboard />
                </PageWrapper>
              }
            />
            <Route
              path="/admin"
              element={
                <PageWrapper>
                  <AdminDashboard />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

// Reusable transition wrapper for page elements
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
