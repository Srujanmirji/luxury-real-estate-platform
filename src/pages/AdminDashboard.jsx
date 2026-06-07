import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { deleteListing, addListing, updateListing } from '../store/listingsSlice'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TrendingUp,
  Building,
  MessageSquare,
  Clock,
  Edit2,
  Trash2,
  Eye,
  Sliders,
  Download,
  Plus,
  X,
  Check
} from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const properties = useSelector((state) => state.listings.items)

  // Drawer & Form States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [formMode, setFormMode] = useState('create') // 'create' | 'edit'
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    location: '',
    price: '',
    beds: '',
    baths: '',
    sqft: '',
    acres: '',
    type: 'Mansions & Estates',
    badge: 'Exclusive',
    amenities: [],
    image: '',
    desc: '',
    advisors: [],
    views: '',
    address: ''
  })

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val)
  }

  // Pre-configured premium image catalog options for quick selection
  const premiumImages = [
    {
      name: 'Glass Forest Monolith',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200&h=800'
    },
    {
      name: 'Malibu Waterfront Oasis',
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200&h=800'
    },
    {
      name: 'Alpine High Timber Chalet',
      url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200&h=800'
    },
    {
      name: 'Modernist Concrete Penthouse',
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200&h=800'
    }
  ]

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this property from the active catalog?')) {
      dispatch(deleteListing(id))
    }
  }

  const openCreateDrawer = () => {
    setFormMode('create')
    setFormData({
      id: '',
      title: '',
      location: '',
      price: '',
      beds: '',
      baths: '',
      sqft: '',
      acres: '',
      type: 'Mansions & Estates',
      badge: 'Exclusive',
      amenities: ['infinity pool', 'spa'],
      image: premiumImages[0].url,
      desc: '',
      advisors: ['julian-sterling'],
      views: 'Panoramic skyline vistas',
      address: ''
    })
    setIsDrawerOpen(true)
  }

  const openEditDrawer = (property) => {
    setFormMode('edit')
    setFormData({
      ...property,
      price: property.price.toString(),
      beds: property.beds.toString(),
      baths: property.baths.toString(),
      sqft: property.sqft.toString(),
      acres: property.acres.toString()
    })
    setIsDrawerOpen(true)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxListChange = (field, value) => {
    setFormData((prev) => {
      const currentList = prev[field]
      const newList = currentList.includes(value)
        ? currentList.filter((item) => item !== value)
        : [...currentList, value]
      return { ...prev, [field]: newList }
    })
  }

  const handleSelectImagePreset = (url) => {
    setFormData((prev) => ({ ...prev, image: url }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.location || !formData.price || !formData.address) {
      alert('Please fill out all required fields (Title, Location, Address, Offered Price).')
      return
    }

    const priceNum = parseFloat(formData.price) || 0
    const bedsNum = parseInt(formData.beds, 10) || 0
    const bathsNum = parseInt(formData.baths, 10) || 0
    const sqftNum = parseInt(formData.sqft, 10) || 0
    const acresNum = parseFloat(formData.acres) || 0

    if (formMode === 'create') {
      // Create a unique slugified ID
      const generatedId = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 1000)
      const newProperty = {
        ...formData,
        id: generatedId,
        price: priceNum,
        beds: bedsNum,
        baths: bathsNum,
        sqft: sqftNum,
        acres: acresNum
      }
      dispatch(addListing(newProperty))
    } else {
      const updatedProperty = {
        ...formData,
        price: priceNum,
        beds: bedsNum,
        baths: bathsNum,
        sqft: sqftNum,
        acres: acresNum
      }
      dispatch(updateListing(updatedProperty))
    }

    closeDrawer()
  }

  const kpiData = [
    {
      label: 'Total Portfolio Value',
      value: '$4.2B',
      change: '+12%',
      progress: 75,
      icon: TrendingUp
    },
    {
      label: 'Active Listings',
      value: properties.length.toString(),
      change: '+8 new entry',
      progress: null,
      icon: Building
    },
    {
      label: 'Pending Inquiries',
      value: '28',
      change: 'Priority response',
      progress: null,
      icon: MessageSquare
    },
    {
      label: 'Avg. Closing Time',
      value: '18 Days',
      change: 'Top 1% industry',
      progress: null,
      icon: Clock
    }
  ]

  const agents = [
    {
      name: 'Eleanor Thorne',
      deal: '12 Closings • $84M',
      rank: '#1',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150'
    },
    {
      name: 'Julian Rossi',
      deal: '9 Closings • $62M',
      rank: '#2',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'
    },
    {
      name: 'Sienna Ward',
      deal: '7 Closings • $45M',
      rank: '#3',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150'
    }
  ]

  const chartBars = [
    { label: 'JAN', height: '60%' },
    { label: 'FEB', height: '85%' },
    { label: 'MAR', height: '70%' },
    { label: 'APR', height: '95%', active: true },
    { label: 'MAY', height: '65%' }
  ]

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto text-left min-h-screen relative">
      
      {/* Title Intro */}
      <header className="mb-10 pb-6 border-b border-white/5 flex flex-col sm:flex-row justify-between sm:items-end gap-6">
        <div>
          <h1 className="font-display text-4xl text-on-surface mb-2">System Analytics</h1>
          <p className="font-body text-sm text-on-surface-variant">
            Platform performance metrics, lead distributions, and brokerage catalogs.
          </p>
        </div>
        <button
          onClick={openCreateDrawer}
          className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container px-6 py-3 rounded-lg font-body text-xs font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-2 gold-glow"
        >
          <Plus className="w-4 h-4 text-on-primary" /> NEW LISTING
        </button>
      </header>

      {/* KPI Counters Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {kpiData.map((kpi, idx) => {
          const IconComponent = kpi.icon
          return (
            <GlassCard key={idx} className="p-8 relative overflow-hidden" hoverEffect={true}>
              <div className="absolute right-0 top-0 p-4 text-primary opacity-5">
                <IconComponent className="w-24 h-24" />
              </div>
              <p className="font-body text-[9px] font-bold text-on-surface-variant tracking-widest uppercase mb-2">
                {kpi.label}
              </p>
              <div className="flex items-end justify-between">
                <h3 className="font-display text-3xl font-semibold text-primary">{kpi.value}</h3>
                <span className="text-[10px] font-bold text-primary pb-0.5">{kpi.change}</span>
              </div>
              {kpi.progress !== null && (
                <div className="mt-4 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary shadow-[0_0_12px_#d4af37]"
                    style={{ width: `${kpi.progress}%` }}
                  />
                </div>
              )}
            </GlassCard>
          )
        })}
      </section>

      {/* Analytics Rows */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        
        {/* Chart Column */}
        <div className="lg:col-span-8">
          <GlassCard className="p-8 flex flex-col h-[400px]" hoverEffect={false}>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="font-display text-xl text-on-surface">Market Interest</h2>
                <p className="font-body text-[9px] font-bold text-on-surface-variant tracking-widest uppercase mt-0.5">
                  Portfolio engagement trends by month
                </p>
              </div>
              <div className="flex gap-4 font-body text-[9px] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-primary">
                  <span className="w-2 h-2 bg-primary rounded-full" /> Modernist
                </span>
                <span className="flex items-center gap-1.5 text-outline">
                  <span className="w-2 h-2 bg-outline rounded-full" /> Heritage
                </span>
              </div>
            </div>

            {/* Simulated bar chart graph */}
            <div className="flex-1 flex items-end justify-between gap-6 pb-2">
              {chartBars.map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-3 group">
                  <div className="w-full bg-surface-container-highest rounded-t-lg relative flex flex-col justify-end overflow-hidden h-48">
                    {/* Shadow overlay */}
                    <div className="w-full bg-primary/10 h-full group-hover:bg-primary/25 transition-all" />
                    
                    {/* Dynamic Bar height */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: bar.height }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`absolute bottom-0 w-full bg-primary ${
                        bar.active ? 'shadow-[0_0_20px_rgba(242,202,80,0.4)]' : ''
                      }`}
                    />
                  </div>
                  <span className={`font-body text-[10px] font-bold ${bar.active ? 'text-primary' : 'text-outline'}`}>
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Performer list column */}
        <div className="lg:col-span-4">
          <GlassCard className="p-8 flex flex-col h-[400px] justify-between" hoverEffect={false}>
            <div>
              <h2 className="font-display text-xl text-on-surface mb-6">Top Performers</h2>
              <div className="space-y-6">
                {agents.map((agent, idx) => (
                  <div key={idx} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full overflow-hidden border border-primary/20 bg-surface-container-high">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          src={agent.image}
                          alt={agent.name}
                        />
                      </div>
                      <div className="text-left font-body">
                        <p className="text-xs font-bold text-on-surface tracking-wide">{agent.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">{agent.deal}</p>
                      </div>
                    </div>
                    <span className="text-primary font-display font-semibold text-base">{agent.rank}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full py-2.5 border border-primary/20 text-primary hover:bg-primary/5 font-body text-xs font-bold tracking-widest uppercase rounded-lg transition-colors mt-6">
              View Agent Catalog
            </button>
          </GlassCard>
        </div>
      </section>

      {/* Spreadsheet database listing management table */}
      <section className="glass-card rounded-2xl overflow-hidden border border-white/5 bg-surface-container-lowest/50">
        <div className="p-6 md:p-8 border-b border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h2 className="font-display text-2xl text-on-surface">Active Portfolio</h2>
            <p className="font-body text-[9px] font-bold text-on-surface-variant tracking-widest uppercase mt-0.5">
              Portfolio database manipulation
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => alert('Filter applied to active portfolio.')}
              className="px-5 py-2 border border-outline-variant/30 rounded-full font-body text-[10px] font-bold tracking-wider text-on-surface hover:border-primary transition-colors flex items-center gap-1.5 uppercase"
            >
              <Sliders className="w-3.5 h-3.5" /> Filter
            </button>
            <button
              onClick={() => alert('CSV file containing metadata has been generated.')}
              className="px-5 py-2 border border-outline-variant/30 rounded-full font-body text-[10px] font-bold tracking-wider text-on-surface hover:border-primary transition-colors flex items-center gap-1.5 uppercase"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>
        </div>

        {/* Database table list */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-body text-xs">
            <thead>
              <tr className="bg-surface-container-low/40 text-on-surface-variant font-bold tracking-wider uppercase border-b border-white/5">
                <th className="py-4.5 px-6 md:px-8">Property</th>
                <th className="py-4.5 px-6 md:px-8">Location</th>
                <th className="py-4.5 px-6 md:px-8">Price</th>
                <th className="py-4.5 px-6 md:px-8">Type</th>
                <th className="py-4.5 px-6 md:px-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {properties.map((prop) => (
                  <motion.tr
                    key={prop.id}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                    className="hover:bg-primary/5 transition-colors group"
                  >
                    {/* Item title & details */}
                    <td className="py-4 px-6 md:px-8">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-11 rounded bg-surface-container overflow-hidden shrink-0">
                          <img className="w-full h-full object-cover group-hover:scale-105 transition-transform" src={prop.image} alt={prop.title} />
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{prop.title}</p>
                          <p className="text-[10px] text-outline mt-0.5">{prop.id.toUpperCase()}</p>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-6 md:px-8 text-on-surface-variant font-medium">
                      {prop.location}
                    </td>

                    {/* Price */}
                    <td className="py-4 px-6 md:px-8 text-primary font-bold">
                      {formatPrice(prop.price)}
                    </td>

                    {/* Badge type */}
                    <td className="py-4 px-6 md:px-8">
                      <span className="px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary font-bold text-[9px] uppercase tracking-wider rounded-full">
                        {prop.type.split(' ')[0]}
                      </span>
                    </td>

                    {/* Actions button */}
                    <td className="py-4 px-6 md:px-8 text-right">
                      <div className="flex justify-end gap-3">
                        <a
                          href={`/property/${prop.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-on-surface-variant hover:text-primary transition-colors p-1 flex items-center"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => openEditDrawer(prop)}
                          className="text-on-surface-variant hover:text-primary transition-colors p-1"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(prop.id)}
                          className="text-on-surface-variant hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sliding Form Panel Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-xl bg-surface-container border-l border-white/10 h-full shadow-2xl flex flex-col z-10"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-surface-container-low">
                <div>
                  <h2 className="font-display text-2xl text-on-surface font-semibold">
                    {formMode === 'create' ? 'Curate Luxury Listing' : 'Edit Listing Portfolio'}
                  </h2>
                  <p className="font-body text-[9px] font-bold text-primary tracking-widest uppercase mt-1">
                    {formMode === 'create' ? 'Add assets to the catalog' : `Modify ${formData.id.toUpperCase()}`}
                  </p>
                </div>
                <button
                  onClick={closeDrawer}
                  className="text-on-surface-variant hover:text-primary transition-colors p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Form */}
              <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-6 md:p-8 space-y-6 text-left font-body text-xs">
                
                {/* Section 1: Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-primary font-bold tracking-wider uppercase text-[10px] border-b border-white/5 pb-1.5">
                    1. Basic Assets
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Property Title *</label>
                      <input
                        required
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        placeholder="The Obsidian Pinnacle"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Offered Price (USD) *</label>
                      <input
                        required
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        placeholder="42500000"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Location Region *</label>
                      <input
                        required
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="Bel Air, Los Angeles"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Full Address *</label>
                      <input
                        required
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="1204 Bel Air Crest, Los Angeles, CA 90077"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Specifications */}
                <div className="space-y-4">
                  <h3 className="text-primary font-bold tracking-wider uppercase text-[10px] border-b border-white/5 pb-1.5">
                    2. Structural Details
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Beds</label>
                      <input
                        type="number"
                        name="beds"
                        value={formData.beds}
                        onChange={handleInputChange}
                        placeholder="6"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Baths</label>
                      <input
                        type="number"
                        name="baths"
                        value={formData.baths}
                        onChange={handleInputChange}
                        placeholder="8"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Sq Ft</label>
                      <input
                        type="number"
                        name="sqft"
                        value={formData.sqft}
                        onChange={handleInputChange}
                        placeholder="15000"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Acres</label>
                      <input
                        type="number"
                        step="any"
                        name="acres"
                        value={formData.acres}
                        onChange={handleInputChange}
                        placeholder="2.5"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Property Type</label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors cursor-pointer"
                      >
                        <option>Mansions & Estates</option>
                        <option>Sky Penthouses</option>
                        <option>Private Villas</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Badge Tag</label>
                      <input
                        type="text"
                        name="badge"
                        value={formData.badge}
                        onChange={handleInputChange}
                        placeholder="Off-Market Exclusive"
                        className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Panoramas & Views</label>
                    <input
                      type="text"
                      name="views"
                      value={formData.views}
                      onChange={handleInputChange}
                      placeholder="Panoramic canyons and canyon skyline views"
                      className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>

                {/* Section 3: Visual Assets */}
                <div className="space-y-4">
                  <h3 className="text-primary font-bold tracking-wider uppercase text-[10px] border-b border-white/5 pb-1.5">
                    3. Visual Assets & Presets
                  </h3>

                  <div className="space-y-1.5">
                    <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Image URL</label>
                    <input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-on-surface-variant/60 text-[9px] uppercase tracking-wider mb-2">Or select from curated premium presets:</span>
                    <div className="grid grid-cols-2 gap-3">
                      {premiumImages.map((img, i) => (
                        <div
                          key={i}
                          onClick={() => handleSelectImagePreset(img.url)}
                          className={`cursor-pointer rounded border p-2 flex items-center gap-2 transition-all ${
                            formData.image === img.url
                              ? 'border-primary bg-primary/5'
                              : 'border-white/5 bg-surface-container-high/40 hover:border-white/20'
                          }`}
                        >
                          <div className="w-10 h-8 rounded overflow-hidden shrink-0">
                            <img className="w-full h-full object-cover" src={img.url} alt={img.name} />
                          </div>
                          <span className="text-[9px] leading-tight font-medium text-on-surface truncate">{img.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 4: Details & Curators */}
                <div className="space-y-4">
                  <h3 className="text-primary font-bold tracking-wider uppercase text-[10px] border-b border-white/5 pb-1.5">
                    4. Details & Curators
                  </h3>

                  <div className="space-y-1.5">
                    <label className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Curator Description</label>
                    <textarea
                      name="desc"
                      value={formData.desc}
                      onChange={handleInputChange}
                      placeholder="The estate represents the absolute peak of contemporary craftsmanship..."
                      className="w-full bg-surface-container-high border border-white/5 rounded px-3 py-2.5 text-on-surface outline-none focus:border-primary/50 transition-colors resize-none"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Advisors Checkbox */}
                    <div className="space-y-2.5">
                      <span className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Assigned Advisors</span>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.advisors.includes('julian-sterling')}
                            onChange={() => handleCheckboxListChange('advisors', 'julian-sterling')}
                            className="rounded bg-transparent border-white/20 text-primary focus:ring-0"
                          />
                          <span>Julian Sterling</span>
                        </label>
                        <label className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.advisors.includes('elena-vance')}
                            onChange={() => handleCheckboxListChange('advisors', 'elena-vance')}
                            className="rounded bg-transparent border-white/20 text-primary focus:ring-0"
                          />
                          <span>Elena Vance</span>
                        </label>
                      </div>
                    </div>

                    {/* Amenities Checkbox */}
                    <div className="space-y-2.5">
                      <span className="block text-on-surface-variant/80 uppercase tracking-wide text-[9px]">Amenities</span>
                      <div className="grid grid-cols-2 gap-2">
                        {['infinity pool', 'cinema', 'wine cellar', 'helipad', 'spa', 'hot tub'].map((amenity) => (
                          <label key={amenity} className="flex items-center gap-2 cursor-pointer capitalize">
                            <input
                              type="checkbox"
                              checked={formData.amenities.includes(amenity)}
                              onChange={() => handleCheckboxListChange('amenities', amenity)}
                              className="rounded bg-transparent border-white/20 text-primary focus:ring-0"
                            />
                            <span className="truncate">{amenity}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-6 border-t border-white/5 flex gap-4">
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="flex-1 py-4 border border-white/10 hover:border-white/20 rounded font-body text-xs font-bold tracking-widest uppercase transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container py-4 rounded font-body text-xs font-bold tracking-widest uppercase transition-transform active:scale-98 gold-glow flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" /> Save Portfolio
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
