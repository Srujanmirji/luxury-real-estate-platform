import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  setSearch,
  setPriceRange,
  togglePropertyType,
  toggleAmenity,
  setSortBy,
  clearFilters,
  toggleFavorite
} from '../store/listingsSlice'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Search, SlidersHorizontal, MapPin, BedDouble, Bath, Maximize2, Trash2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function ListingsPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const properties = useSelector((state) => state.listings.items)
  const favorites = useSelector((state) => state.listings.favorites)
  const filters = useSelector((state) => state.listings.filters)
  const sortBy = useSelector((state) => state.listings.sortBy)

  // Filter listings logic
  const filteredProperties = properties
    .filter((item) => {
      // Search query filter (location or title)
      const matchesSearch =
        item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        item.location.toLowerCase().includes(filters.search.toLowerCase())
      
      // Location filter (from hero search)
      const matchesLocation =
        !filters.location ||
        item.location.toLowerCase().includes(filters.location.toLowerCase())

      // Price filter
      const matchesPrice =
        item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1]

      // Property type filter
      const matchesType =
        filters.propertyTypes.length === 0 || filters.propertyTypes.includes(item.type)

      // Amenities filter
      const matchesAmenities =
        filters.amenities.length === 0 ||
        filters.amenities.every((amenity) =>
          item.amenities.map(a => a.toLowerCase()).includes(amenity.toLowerCase())
        )

      return matchesSearch && matchesLocation && matchesPrice && matchesType && matchesAmenities
    })
    .sort((a, b) => {
      if (sortBy === 'Price (High to Low)') return b.price - a.price
      if (sortBy === 'Price (Low to High)') return a.price - b.price
      if (sortBy === 'Newest') return b.badge === 'New Listing' ? 1 : -1
      return 0
    })

  const formatPrice = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val)
  }

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value)
    dispatch(setPriceRange([filters.priceRange[0], value]))
  }

  const isFavorite = (id) => favorites.includes(id)

  const amenitiesOptions = ['Helipad', 'Wine Cellar', 'Infinity Pool', 'Cinema']
  const propertyTypeOptions = ['Mansions & Estates', 'Sky Penthouses', 'Private Villas']

  return (
    <div className="pt-28 pb-20 px-6 md:px-margin-desktop max-w-container-max mx-auto text-left">
      {/* Header */}
      <header className="mb-12">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-primary mb-4">
          Curated Residences
        </h1>
        <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
          Discover an exclusive portfolio of properties selected for their architectural significance,
          prestigious locations, and unparalleled craftsmanship.
        </p>
      </header>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3 space-y-8 lg:sticky lg:top-28 h-fit bg-surface-container-low/30 p-6 rounded-xl border border-white/5">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h2 className="font-body text-xs font-semibold tracking-widest text-primary uppercase flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </h2>
            <button
              onClick={() => dispatch(clearFilters())}
              className="text-[10px] font-bold text-on-surface-variant hover:text-primary tracking-wider uppercase transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
              Keyword Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <input
                value={filters.search}
                onChange={(e) => dispatch(setSearch(e.target.value))}
                className="w-full bg-surface-container border border-outline-variant/30 text-on-surface rounded-lg pl-9 pr-4 py-2.5 text-xs outline-none focus:border-primary transition-colors"
                placeholder="Search location or estate name..."
                type="text"
              />
            </div>
          </div>

          {/* Sort selection */}
          <div className="space-y-2">
            <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="w-full bg-surface-container border border-outline-variant/30 text-on-surface rounded-lg px-4 py-2.5 text-xs outline-none focus:border-primary transition-colors cursor-pointer"
            >
              <option>Price (High to Low)</option>
              <option>Price (Low to High)</option>
              <option>Newest</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-4">
            <div className="flex justify-between items-end text-xs">
              <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
                Price Cap
              </label>
              <span className="text-on-surface-variant font-medium">
                {formatPrice(filters.priceRange[1])}
              </span>
            </div>
            <input
              className="w-full cursor-pointer"
              max="60000000"
              min="2000000"
              step="500000"
              type="range"
              value={filters.priceRange[1]}
              onChange={handlePriceChange}
            />
          </div>

          {/* Property Types */}
          <div className="space-y-3">
            <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
              Property Type
            </label>
            <div className="space-y-2.5">
              {propertyTypeOptions.map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    checked={filters.propertyTypes.includes(type)}
                    onChange={() => dispatch(togglePropertyType(type))}
                    className="rounded border-outline-variant/50 bg-transparent text-primary focus:ring-0 w-4 h-4 cursor-pointer"
                    type="checkbox"
                  />
                  <span className="font-body text-xs text-on-surface-variant group-hover:text-primary transition-colors">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Amenities Chips */}
          <div className="space-y-3">
            <label className="font-body text-[10px] font-semibold text-primary tracking-widest uppercase block">
              Amenities
            </label>
            <div className="flex flex-wrap gap-2">
              {amenitiesOptions.map((amenity) => {
                const isActive = filters.amenities.includes(amenity.toLowerCase())
                return (
                  <button
                    key={amenity}
                    onClick={() => dispatch(toggleAmenity(amenity))}
                    className={`px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase border rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-primary/20 border-primary text-primary'
                        : 'border-outline-variant/40 text-on-surface-variant hover:border-primary hover:text-primary'
                    }`}
                  >
                    {amenity}
                  </button>
                )
              })}
            </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <div className="lg:col-span-9">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20 bg-surface-container-low/20 rounded-xl border border-white/5 space-y-4">
              <p className="text-on-surface-variant font-medium text-sm">No exclusive estates match your active criteria.</p>
              <button
                onClick={() => dispatch(clearFilters())}
                className="bg-primary text-on-primary px-6 py-2 rounded-full font-body text-xs font-semibold tracking-wider uppercase hover:opacity-95 transition-opacity"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-gutter"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((prop) => (
                  <motion.div
                    layout
                    key={prop.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                  >
                    <GlassCard
                      onClick={() => navigate(`/property/${prop.id}`)}
                      className="group overflow-hidden flex flex-col h-full cursor-pointer shadow-lg hover:shadow-xl"
                    >
                      {/* Image header */}
                      <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                        <img
                          className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                          alt={prop.title}
                          src={prop.image}
                        />
                        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                          {/* Favorite Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              dispatch(toggleFavorite(prop.id))
                            }}
                            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-primary transition-all duration-300 hover:scale-110 active:scale-95 border border-white/10"
                          >
                            <Heart
                              className={`w-4.5 h-4.5 transition-colors duration-300 ${
                                isFavorite(prop.id) ? 'fill-primary text-primary' : 'text-on-surface'
                              }`}
                            />
                          </button>
                          {prop.badge && (
                            <span className="bg-primary/95 text-on-primary px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest shadow-md">
                              {prop.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h3 className="font-display text-xl md:text-2xl text-on-surface group-hover:text-primary transition-colors">
                                {prop.title}
                              </h3>
                              <p className="text-on-surface-variant font-body text-[10px] flex items-center gap-1 uppercase tracking-widest font-semibold mt-1">
                                <MapPin className="w-3.5 h-3.5 text-primary" /> {prop.location}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-primary font-bold text-base md:text-lg">
                                {formatPrice(prop.price)}
                              </p>
                              <p className="text-[9px] text-on-surface-variant font-bold tracking-widest uppercase mt-0.5">
                                Private Offering
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Specs bar */}
                        <div className="flex justify-between border-t border-white/5 pt-6 mt-6 text-on-surface-variant font-body text-xs font-semibold tracking-wider uppercase">
                          <span className="flex items-center gap-1.5">
                            <BedDouble className="w-4 h-4 text-primary" /> {prop.beds} Beds
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Bath className="w-4 h-4 text-primary" /> {prop.baths} Baths
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Maximize2 className="w-4 h-4 text-primary" /> {prop.sqft.toLocaleString()} Sqft
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
