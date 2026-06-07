import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setSearch, setLocation, togglePropertyType, setPriceRange } from '../store/listingsSlice'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Quote } from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function LandingPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [heroSearch, setHeroSearch] = useState('')
  const [heroBudget, setHeroBudget] = useState('$10M - $25M')
  const [heroType, setHeroType] = useState('Contemporary Villa')

  const handleSearch = (e) => {
    e.preventDefault()
    
    // Configure Redux Filters based on Hero selection
    if (heroSearch) {
      dispatch(setLocation(heroSearch))
    }
    
    // Map budget string to numeric range
    if (heroBudget === '$5M - $10M') {
      dispatch(setPriceRange([5000000, 10000000]))
    } else if (heroBudget === '$10M - $25M') {
      dispatch(setPriceRange([10000000, 25000000]))
    } else if (heroBudget === '$25M+') {
      dispatch(setPriceRange([25000000, 100000000]))
    }

    navigate('/listings')
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 12 } }
  }

  const featuredProperties = [
    {
      id: 'obsidian-zenith',
      title: 'The Obsidian Zenith',
      location: 'Bel Air, Los Angeles',
      price: '$42,500,000',
      badge: 'Off-Market Exclusive',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlzHw8tzoEFzyWnk_F0FkHSJAlE3HjFVDJlH6vJfLCSP5sH7HpjqEtCelIYycp5ydmg9qXOvqM4EpkcV1OCzgBj3kix7CmUwNLm1OR5BcHsPHuM7ES51rdQnXEDRHQQS4LeYogfDXis2txBUhX8p8cpitQA-WolrDXGRs-KoHGK5UbdlHZCPknwgp_j_Ra3DmDrbimRS8DblH4Kmzk6FuSjDnlTN2LvdbUFwSxNMLbdoG1KxNxv01WB_ylJG-Q4dW1XB85FN4qwrZB',
      colSpan: 'md:col-span-8'
    },
    {
      id: 'azure-cliffside',
      title: 'Azure Cliffside',
      location: 'Malibu, CA',
      price: '$18,750,000',
      badge: 'Exclusive',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2UXkyrIN5o9TSwm9SvhoIRl-JdJH5NmzN3XldvgOGBYDCuadQZsQ6o5fPDwOnY9IBgrX0HWFwIHZJdnQKDPTT5KLTqj7W0yKDdhExvyOfIVzg-TS5TVRsaB4TusiW7DeebgnQ89T0rAbZPg7oIXa8FLYbWROOg5HvKTXrA5WKhffRd44PbkbxGlW56nVj9o6oc99PlX-W5FtQM8Y4fa3NdoAMgK1HeTCEMBwCYjC86qwhS8PIsMnNEYWnW9elPHPBcPXna3Bspf-T',
      colSpan: 'md:col-span-4'
    },
    {
      id: 'forest-monolith',
      title: 'Forest Monolith',
      location: 'Aspen, CO',
      price: '$9,200,000',
      badge: 'New Listing',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjTNx3jyVhIDQMM9GY_R4JnnR787DVzPBTKP7-BFrCwn3nhc_az2HMbDFB3Nfsdku23O2NNXELWzcXspHqQtlk59oVsGI9bnSUX5sjrXLWHr8CUGAzItx1SVkzsRj09upz_v4jIOdMNnlC15tms52U6QcMnpzTFbNxtBva0Mg7O8LN14YbQHeLabTCGAWGlimHmxJXZE03GJLegoOym_k1cr_qAJFzsE_kw7mwa2ehwnE71fYJMzTG1bsZiF-H5mSWwvKSUBbyXGiN',
      colSpan: 'md:col-span-4'
    },
    {
      id: 'alpine-sanctuary',
      title: 'Alpine Sanctuary',
      location: 'Aspen, CO',
      price: '$24,000,000',
      badge: 'Premium Tier',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYGFtgSryFpuqOr8r69GyEPvcs8rZpyAl54MsURvXSmBd2Qq2WvAlcI_xHJZW4umxWMpgz4zIVqq6CbHRLY7uKJxnHXP3pGwZr_a-fM3oCU8YGAFVOQLdxmkQGGJ5uV0aBtXF64dRw47Qc9cvKlneG-zJAuwbvAInROyhNa1W83f8dO-8_1jbdrTtgDbATlXtJIQgE60_OSCIlV998CggLoF17NGMHY3oPMFm0KjQitz7FkyIMDlYlpbkMOHCaD7FoEjDNd0j4j1lV',
      colSpan: 'md:col-span-8'
    }
  ]

  const testimonials = [
    {
      text: '"XYZ Estates provided a level of discretion and professionalism I haven\'t found elsewhere. They secured our off-market penthouse with absolute precision."',
      author: 'Julian Thorne',
      title: 'Venture Partner',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgNx3wCFgrRJXt0u1cOMn0usybI-2ma9rZ3bG8geV_gh7EmDm655kg4EuMpgaKekulnSC-uiGQTL_Re1_1aT_WzfaEJFC7ngMk8rZmWU7VwdvIeh557Irj62INmt0VTzeemjWlKJ8yQKFjG6_I5K4YsrmPCW551TKlgaG79ijKkc9Wt9LKpga7HvXgnGeECB137DpOj0z3duZg8pJ0IijOvLafXsFPIzD3LijdOAsyWxhRaYzlEzSNF2F57nhtJW1hvXUHXhEuOMn5'
    },
    {
      text: '"The architectural expertise they brought to the table helped us see the true potential of our estate. Truly a concierge-level experience from start to finish."',
      author: 'Elena Rossi',
      title: 'Creative Director',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmYsxtN8f9VZmNZLsIdFvECxefiIJhwH2lyTmDe4lpI_us1hmiMI8qY8BahvcTA81FqYHYGL3gzgQf8s_LgtiTve1pLdTJ-htJ9Zb6oaXaPj7SarJld6TbEPJptoeJUgsuKdJm2yaxwf5syxrIj1Rpl-S9XNmM317nIb7cbD1Enmqnm7vy3w8mLFLU46OYu5Y6cA_R93YgKARyvjAxzHg2jDX-hv3iqGFefB0LpCinYzLUgq7gvTNwXPgtgK-xLbKm_lHlPBFXaMLQ'
    },
    {
      text: '"Navigating the UHNW real estate market requires an insider\'s touch. XYZ Estates is the only agency we trust with our international portfolio."',
      author: 'Marcus Vane',
      title: 'Tech Founder',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjBmJKJTjwhzj0z190v70gOSQkZymYW0XIksgwNhrOjaTx20ZA31vflbKQ6EW2azZL7UWoDVdya72zv9Fd0CTQisS1oGISD5ByeL1gdJfPdD2jf1qd66DzD5eGRbJ-EXnz8yTADaTqR7DvGkrkG3xMZQJwFB9YI5xQJi2-Frnjj1lMJnBB33JXmhYoFP34d1nIdweRV_pCdPvyJn1_GyuG2iqHRpJYkXPlZ5PnBcOGuDuEoy-kMoY_n2J38vU7Q2gwALAvWkXpQ6_Q'
    }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Header Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 15 }}
            className="w-full h-full object-cover brightness-[0.45]"
            alt="Luxury modern estate at twilight"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLIQ_h4yIItl99F1HfxgZG9c2MmakcOGZzObWRmXnSO9DXBVNRgYSi8M2D5Xu3qeUTm78t_N2drgiMMylqURQAQ_-yYXxOJVcOLxnqSewqkdzx-1ZpqubDrJjMXhcNQb-dhw-UVD5vbkku1GtWBkvtqB2ciDWSC7CYHJVclHn3-mekM4j-Lh7xMbYq1euIRWIpAzPw0LFM9oXL3IEU1dhQ2YK8ACBctVXQX5gXod_rhlPZoG4kn4Pkpd8E1zDc3g3jlvz_boO2MGjT"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/95"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-display text-4xl sm:text-5xl md:text-7xl text-primary mb-8 leading-tight tracking-tight"
          >
            Find Your Dream <br />
            Luxury Home
          </motion.h1>

          {/* Search Panel */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSearch}
            className="glass-panel p-3 rounded-xl sm:rounded-full max-w-4xl mx-auto mt-12 flex flex-col lg:flex-row items-center gap-3 shadow-2xl"
          >
            <div className="flex-1 w-full px-6 py-2.5 text-left border-b lg:border-b-0 lg:border-r border-white/5">
              <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block mb-1">
                Location
              </label>
              <input
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                className="bg-transparent border-none p-0 text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full font-body text-sm outline-none"
                placeholder="Beverly Hills, CA"
                type="text"
              />
            </div>
            <div className="flex-1 w-full px-6 py-2.5 text-left border-b lg:border-b-0 lg:border-r border-white/5">
              <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block mb-1">
                Budget
              </label>
              <select
                value={heroBudget}
                onChange={(e) => setHeroBudget(e.target.value)}
                className="bg-transparent border-none p-0 text-on-surface focus:ring-0 w-full font-body text-sm outline-none cursor-pointer"
              >
                <option className="bg-surface-container-high">$5M - $10M</option>
                <option className="bg-surface-container-high">$10M - $25M</option>
                <option className="bg-surface-container-high">$25M+</option>
              </select>
            </div>
            <div className="flex-1 w-full px-6 py-2.5 text-left mb-2 lg:mb-0">
              <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block mb-1">
                Property Type
              </label>
              <select
                value={heroType}
                onChange={(e) => setHeroType(e.target.value)}
                className="bg-transparent border-none p-0 text-on-surface focus:ring-0 w-full font-body text-sm outline-none cursor-pointer"
              >
                <option className="bg-surface-container-high">Contemporary Villa</option>
                <option className="bg-surface-container-high">Historic Estate</option>
                <option className="bg-surface-container-high">Penthouse</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full lg:w-auto bg-primary hover:bg-primary-container text-on-primary-container h-14 px-8 rounded-full font-body text-xs font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 whitespace-nowrap"
            >
              Search Estates
            </button>
          </motion.form>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="py-20 bg-surface-container-lowest border-y border-outline-variant/20 relative">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <h3 className="text-primary font-display text-5xl font-semibold">500+</h3>
            <p className="font-body text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">
              Properties Sold
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-primary font-display text-5xl font-semibold">1200+</h3>
            <p className="font-body text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">
              Happy Clients
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-primary font-display text-5xl font-semibold">45</h3>
            <p className="font-body text-[10px] text-on-surface-variant tracking-[0.2em] uppercase font-bold">
              Cities Covered
            </p>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 md:py-32 px-6 md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 gap-8">
          <div className="max-w-xl text-left">
            <p className="font-body text-xs font-bold text-primary tracking-[0.3em] uppercase mb-4">
              Curated Collection
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">Exclusive Properties</h2>
          </div>
          <Link
            to="/listings"
            className="font-body text-xs font-bold text-primary border-b border-primary/20 hover:border-primary pb-2 tracking-widest uppercase transition-all duration-300"
          >
            View All Listings
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter"
        >
          {featuredProperties.map((prop) => (
            <motion.div
              key={prop.id}
              variants={itemVariants}
              onClick={() => navigate(`/property/${prop.id}`)}
              className={`${prop.colSpan} group cursor-pointer`}
            >
              <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:h-[420px] glass-panel rounded-xl">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
                  alt={prop.title}
                  src={prop.image}
                />
                <div className="absolute top-6 left-6">
                  <span className="glass-panel px-4 py-1.5 rounded-full font-body text-[9px] font-bold text-primary uppercase tracking-widest">
                    {prop.badge}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8 text-left">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2">
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl text-on-surface mb-2">
                        {prop.title}
                      </h3>
                      <p className="font-body text-xs text-on-surface-variant flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" /> {prop.location}
                      </p>
                    </div>
                    <p className="font-display text-xl sm:text-2xl text-primary font-bold">
                      {prop.price}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface-container-low/40">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16 md:mb-20">
            <p className="font-body text-xs font-bold text-primary tracking-[0.3em] uppercase mb-4">
              Our Reputation
            </p>
            <h2 className="font-display text-3xl md:text-5xl">Client Voices</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {testimonials.map((test, index) => (
              <GlassCard
                key={index}
                className="p-8 md:p-10 flex flex-col justify-between"
                hoverEffect={true}
              >
                <div>
                  <Quote className="w-8 h-8 text-primary opacity-50 mb-6" />
                  <p className="font-body text-sm leading-relaxed text-on-surface italic mb-8">
                    {test.text}
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/20">
                    <img className="w-full h-full object-cover" src={test.image} alt={test.author} />
                  </div>
                  <div className="text-left">
                    <p className="font-body text-xs font-bold text-primary tracking-wider uppercase">
                      {test.author}
                    </p>
                    <p className="text-[10px] text-on-surface-variant uppercase font-medium">
                      {test.title}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Luxury home entryway"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsS85Q7FdD92sJUMgGR4gt3VBSf9fIRqCwTZKgDUE-f9QU3rahPkiUQFnrk2GXjkbEgLGoSYbifUhs2S_B6Xuf82ApnuUjpRJmHCWB19vxteM0ssXM3pEfvqjUTZi37KvQ4gPcQQCOfDe0NclqkL_4nRlzrAMwbJRjii3EZnC_E_r6eJ5NIgLECThsZ-PDzC248DU2y5djTOz5oiu-SRxEhsAd3qfGsEv-T9v0Pd6D1at21wZs7AYAwv6q_p2_WD67U8ZGikAJvkwF"
          />
          <div className="absolute inset-0 bg-black/85 backdrop-blur-[1px]"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-margin-desktop text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl leading-tight">Ready to find your legacy?</h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Whether you are looking to acquire a masterpiece or list your high-end property, our advisors are ready to guide you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => navigate('/contact')}
                className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container px-8 py-4 rounded-full font-body text-xs font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 gold-glow"
              >
                List Your Property
              </button>
              <button
                onClick={() => navigate('/schedule')}
                className="border border-primary text-primary hover:bg-primary/10 px-8 py-4 rounded-full font-body text-xs font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
              >
                Request Private Tour
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
