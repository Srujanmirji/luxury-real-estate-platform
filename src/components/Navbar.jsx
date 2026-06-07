import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { setUserRole } from '../store/userSlice'
import { Menu, X, Search, ChevronDown, User, Shield, LogOut } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const currentUser = useSelector((state) => state.user.currentUser)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Listings', path: '/listings' },
    { label: 'Schedule Visit', path: '/schedule' },
    { label: 'Contact', path: '/contact' }
  ]

  const isActive = (path) => location.pathname === path

  const handleRoleChange = (role) => {
    dispatch(setUserRole(role))
    setProfileDropdownOpen(false)
    if (role === 'admin') {
      navigate('/admin')
    } else if (role === 'member') {
      navigate('/member')
    } else {
      navigate('/')
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'py-2 bg-surface/95 backdrop-blur-xl border-white/10 shadow-2xl'
          : 'py-4 bg-surface/80 backdrop-blur-md border-white/5'
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-margin-desktop max-w-container-max mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl md:text-3xl text-primary tracking-tighter hover:opacity-95 transition-opacity"
        >
          XYZ Estates
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-10 font-body text-xs font-semibold tracking-widest uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`pb-1 border-b-2 transition-all duration-300 hover:text-primary ${
                isActive(link.path)
                  ? 'text-primary border-primary'
                  : 'text-on-surface-variant border-transparent'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side operations */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Member/Role Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 px-4 py-2 rounded-full font-body text-xs font-semibold tracking-wider uppercase transition-all duration-300"
            >
              <span className="capitalize">{currentUser.role} Portal</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-surface-container-high border border-primary/20 rounded-xl overflow-hidden shadow-2xl z-50 py-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 border-b border-white/5 mb-1 text-left">
                  <p className="text-xs text-on-surface font-semibold">{currentUser.name}</p>
                  <p className="text-[10px] text-primary tracking-wider uppercase font-semibold mt-0.5">{currentUser.verificationLevel}</p>
                </div>
                <button
                  onClick={() => handleRoleChange('member')}
                  className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2 hover:bg-white/5 transition-colors ${currentUser.role === 'member' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
                >
                  <User className="w-3.5 h-3.5" /> Member Portal
                </button>
                <button
                  onClick={() => handleRoleChange('admin')}
                  className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2 hover:bg-white/5 transition-colors ${currentUser.role === 'admin' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
                >
                  <Shield className="w-3.5 h-3.5" /> Admin Dashboard
                </button>
              </div>
            )}
          </div>

          {/* Quick link button for desktop */}
          <button
            onClick={() => {
              if (currentUser.role === 'admin') {
                navigate('/admin')
              } else {
                navigate('/member')
              }
            }}
            className="hidden lg:block bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container px-5 py-2 font-body text-xs font-bold tracking-wider uppercase rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 gold-glow"
          >
            Dashboard
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary p-1 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-white/10 z-40 px-6 py-6 flex flex-col gap-6 shadow-2xl animate-in fade-in slide-in-from-top-5 duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm tracking-wider uppercase font-semibold pb-2 border-b border-white/5 ${
                  isActive(link.path) ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={currentUser.role === 'admin' ? '/admin' : '/member'}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm tracking-wider uppercase font-semibold text-primary pb-2 border-b border-white/5"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
