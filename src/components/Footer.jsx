import React from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, Share2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full py-16 bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-6 md:px-margin-desktop max-w-container-max mx-auto">
        
        {/* Brand statement */}
        <div className="md:col-span-1 space-y-6">
          <Link to="/" className="font-display text-2xl text-primary block">
            XYZ Estates
          </Link>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-xs">
            Elevating the standard of luxury real estate through architectural passion and unparalleled client service.
          </p>
        </div>

        {/* Explore Links */}
        <div className="space-y-4">
          <p className="font-body text-xs font-semibold tracking-widest text-primary uppercase">Explore</p>
          <ul className="space-y-3 font-body text-sm">
            <li>
              <Link to="/listings" className="text-on-surface-variant hover:text-primary transition-colors">
                New Listings
              </Link>
            </li>
            <li>
              <Link to="/listings" className="text-on-surface-variant hover:text-primary transition-colors">
                Exclusive Estates
              </Link>
            </li>
            <li>
              <Link to="/schedule" className="text-on-surface-variant hover:text-primary transition-colors">
                Private Bookings
              </Link>
            </li>
          </ul>
        </div>

        {/* Corporate Links */}
        <div className="space-y-4">
          <p className="font-body text-xs font-semibold tracking-widest text-primary uppercase">Company</p>
          <ul className="space-y-3 font-body text-sm">
            <li>
              <Link to="/contact" className="text-on-surface-variant hover:text-primary transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/advisors" className="text-on-surface-variant hover:text-primary transition-colors">
                Our Advisors
              </Link>
            </li>
            <li>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                Press & Media
              </a>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div className="space-y-4">
          <p className="font-body text-xs font-semibold tracking-widest text-primary uppercase">Legal</p>
          <ul className="space-y-3 font-body text-sm">
            <li>
              <Link to="/legal" state={{ tab: 'privacy' }} className="text-on-surface-variant hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/legal" state={{ tab: 'terms' }} className="text-on-surface-variant hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/legal" state={{ tab: 'cookies' }} className="text-on-surface-variant hover:text-primary transition-colors">
                Cookie Preferences
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-16 pt-8 border-t border-white/5 px-6 md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <p className="font-body text-[10px] text-on-surface-variant/50 tracking-wider">
          © 2026 XYZ Estates. All rights reserved. Designed for the exceptional.
        </p>
        <div className="flex gap-6 text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-all duration-300">
            <Globe className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-primary transition-all duration-300">
            <Mail className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-primary transition-all duration-300">
            <Share2 className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
