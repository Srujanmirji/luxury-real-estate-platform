import { createSlice } from '@reduxjs/toolkit'

const initialProperties = [
  {
    id: 'obsidian-zenith',
    title: 'The Obsidian Zenith',
    location: 'Bel Air, Los Angeles',
    price: 42500000,
    beds: 8,
    baths: 12,
    sqft: 18400,
    acres: 2.4,
    type: 'Mansions & Estates',
    badge: 'Off-Market Exclusive',
    amenities: ['wine cellar', 'infinity pool', 'cinema', 'helipad'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlzHw8tzoEFzyWnk_F0FkHSJAlE3HjFVDJlH6vJfLCSP5sH7HpjqEtCelIYycp5ydmg9qXOvqM4EpkcV1OCzgBj3kix7CmUwNLm1OR5BcHsPHuM7ES51rdQnXEDRHQQS4LeYogfDXis2txBUhX8p8cpitQA-WolrDXGRs-KoHGK5UbdlHZCPknwgp_j_Ra3DmDrbimRS8DblH4Kmzk6FuSjDnlTN2LvdbUFwSxNMLbdoG1KxNxv01WB_ylJG-Q4dW1XB85FN4qwrZB',
    desc: 'The Obsidian Zenith represents the pinnacle of contemporary design. Every surface has been curated to evoke a sense of calm and power. From the imported Italian marble to the custom carbon-fiber cabinetry, no detail has been overlooked. The estate features a state-of-the-art wellness center, a private screening room with Dolby Atmos sound, and a climate-controlled subterranean gallery for up to twelve vehicles.',
    advisors: ['julian-sterling', 'elena-vance'],
    views: '270-degree views of the canyon and the Pacific horizon',
    address: '1204 Bel Air Crest, Los Angeles, CA 90077'
  },
  {
    id: 'azure-cliffside',
    title: 'Azure Cliffside',
    location: 'Malibu, CA',
    price: 18750000,
    beds: 5,
    baths: 6,
    sqft: 9500,
    acres: 1.8,
    type: 'Private Villas',
    badge: 'Exclusive',
    amenities: ['infinity pool', 'spa', 'wine cellar'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2UXkyrIN5o9TSwm9SvhoIRl-JdJH5NmzN3XldvgOGBYDCuadQZsQ6o5fPDwOnY9IBgrX0HWFwIHZJdnQKDPTT5KLTqj7W0yKDdhExvyOfIVzg-TS5TVRsaB4TusiW7DeebgnQ89T0rAbZPg7oIXa8FLYbWROOg5HvKTXrA5WKhffRd44PbkbxGlW56nVj9o6oc99PlX-W5FtQM8Y4fa3NdoAMgK1HeTCEMBwCYjC86qwhS8PIsMnNEYWnW9elPHPBcPXna3Bspf-T',
    desc: 'A luxurious coastal estate overlooking the Mediterranean-inspired shores of Malibu. The villa features classic stone masonry combined with modern glass accents. Lush green cypress trees frame the composition against a bright turquoise sea. The lighting is warm and golden, capturing the quintessential vibe of beach luxury.',
    advisors: ['elena-vance'],
    views: 'Oceanfront sunset panoramas',
    address: '22108 Pacific Coast Hwy, Malibu, CA 90265'
  },
  {
    id: 'forest-monolith',
    title: 'Forest Monolith',
    location: 'Aspen, CO',
    price: 9200000,
    beds: 4,
    baths: 5,
    sqft: 6800,
    acres: 3.5,
    type: 'Private Villas',
    badge: 'New Listing',
    amenities: ['cinema', 'hot tub', 'infinity pool'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjTNx3jyVhIDQMM9GY_R4JnnR787DVzPBTKP7-BFrCwn3nhc_az2HMbDFB3Nfsdku23O2NNXELWzcXspHqQtlk59oVsGI9bnSUX5sjrXLWHr8CUGAzItx1SVkzsRj09upz_v4jIOdMNnlC15tms52U6QcMnpzTFbNxtBva0Mg7O8LN14YbQHeLabTCGAWGlimHmxJXZE03GJLegoOym_k1cr_qAJFzsE_kw7mwa2ehwnE71fYJMzTG1bsZiF-H5mSWwvKSUBbyXGiN',
    desc: 'A hyper-modern concrete and glass loft nestled in a dark pine forest during autumn. The architecture is brutalist yet refined, with warm cedar wood accents and smoke rising from a sleek outdoor firepit. Deep shadows and moody lighting highlight the textures of raw concrete and golden leaf-covered ground.',
    advisors: ['julian-sterling'],
    views: 'Majestic mountain peak lookouts',
    address: '890 Maroon Creek Rd, Aspen, CO 81611'
  },
  {
    id: 'alpine-sanctuary',
    title: 'Alpine Sanctuary',
    location: 'Aspen, CO',
    price: 24000000,
    beds: 7,
    baths: 8,
    sqft: 15400,
    acres: 4.2,
    type: 'Mansions & Estates',
    badge: 'Premium Tier',
    amenities: ['helipad', 'cinema', 'wine cellar', 'infinity pool'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYGFtgSryFpuqOr8r69GyEPvcs8rZpyAl54MsURvXSmBd2Qq2WvAlcI_xHJZW4umxWMpgz4zIVqq6CbHRLY7uKJxnHXP3pGwZr_a-fM3oCU8YGAFVOQLdxmkQGGJ5uV0aBtXF64dRw47Qc9cvKlneG-zJAuwbvAInROyhNa1W83f8dO-8_1jbdrTtgDbATlXtJIQgE60_OSCIlV998CggLoF17NGMHY3oPMFm0KjQitz7FkyIMDlYlpbkMOHCaD7FoEjDNd0j4j1lV',
    desc: 'A sprawling contemporary ranch-style estate in Aspen, Colorado. The home is surrounded by snow-capped mountains and features massive floor-to-ceiling windows showing a warm, wood-filled interior. The exterior is a mix of dark weathered wood and dark basalt stone. Twilight blue lighting contrasts with the warm amber glow from within the home.',
    advisors: ['julian-sterling'],
    views: 'Panoramic snowy mountain ranges',
    address: '420 Red Mountain Rd, Aspen, CO 81611'
  },
  {
    id: 'aurelian-heights',
    title: 'Aurelian Heights',
    location: 'Bel Air, Los Angeles',
    price: 38500000,
    beds: 7,
    baths: 9,
    sqft: 15400,
    acres: 2.1,
    type: 'Mansions & Estates',
    badge: 'Exclusive',
    amenities: ['infinity pool', 'spa', 'wine cellar', 'cinema'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ_9ePHI5H42IDIuCHsGLWOjO6bYgFQnnBrZ_uUAHSncZSFug-1H50yq4B6OolernnO3QGz63dEklCF2-MvS9lt520dwaYPpZWrT-KjwjvijptDlrPyYtv1c-oizsc9b3c7IGf7RsyoExVB7PBdc0e3pMfuGIRBznfs92w2DiaQDR6SwJ9zzH_BPX5zWLh0KS_yNbCH0A0lbxRGZL4OivKutrqAL4LOoGPOP6ryRgl_9gWSYi6M9LkeFhgB2R2vV1jogzl48-gI3Z5',
    desc: 'A breathtaking architectural masterpiece at dusk with glass walls and golden interior lighting reflecting off a massive infinity pool. The architectural style is minimalist luxury, featuring clean lines and dark stone textures against a deep twilight sky.',
    advisors: ['elena-vance'],
    views: 'Breathtaking city basin vistas',
    address: '1094 Bel Air Rd, Los Angeles, CA 90077'
  },
  {
    id: 'obsidian-peak',
    title: 'Obsidian Peak',
    location: 'Manhattan, NYC',
    price: 28900000,
    beds: 4,
    baths: 5,
    sqft: 6200,
    acres: 0.1,
    type: 'Sky Penthouses',
    badge: 'Off-Market',
    amenities: ['wine cellar', 'cinema'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd_gkAEPJds4rF4cYNH1tkTNSUnA2Ah7ncfrEITg4u7md-iyfGZykBMwSKHnFwJkm37pdBjTbceUyoMTxzO9acnNnvpp20huDgQyNG3TYuUFhmHilMBeAtXhOu5ONy1z55mWq08fK4Zw0MSfgQkAS9Dhk8YS7XGFZ6GJmIgCCcGvUPtZF2-ZloAVOhTxt0Es1PxZY4Sd9uJFQWUVyMXNZzBPkaswgoqb5FLd8GBMpwQ2aJ387_cA5pTNLj0-yjEuyLWWicXjXmJkJj',
    desc: 'A futuristic sky penthouse with floor-to-ceiling windows overlooking a glittering city skyline at night. The interior features dark marble flooring, minimalist champagne gold furniture, and abstract art pieces. The mood is sophisticated and urban.',
    advisors: ['julian-sterling'],
    views: 'Manhattan skyline & Central Park views',
    address: '432 Park Ave Penthouse 88, New York, NY 10022'
  },
  {
    id: 'villa-mariposa',
    title: 'Villa Mariposa',
    location: 'Mykonos, Greece',
    price: 15200000,
    beds: 6,
    baths: 6,
    sqft: 8100,
    acres: 1.2,
    type: 'Private Villas',
    badge: 'New Listing',
    amenities: ['infinity pool', 'spa'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_u1hfRU_rFBearJWsIYZvgC9b6W3-uHsU35TCFbDizAuSnnhf6lyr0kbyrt1HlUHrFZYdxocH9rwnyhP4KxTUf-h-1JN_5t_xkHZBXsZHZo8llRCj3Torvpx4pV90R68qGdsqt76rlSBinzYJuT-04aVx9mrfmmSlQlpDvgm19SEPVhagOuUtX2IlC_6ZL8uFMY0fjwONgpJ-oGp20VlCEzSPS7zmZjftmZNNvrkvn5wsyw0w890VAoQjcmbrFHUwQZ4CdHENJ3LE',
    desc: 'A secluded private island villa with a seamless indoor-outdoor design, featuring a thatched roof and open-air lounge areas. White sandy beaches and turquoise water are visible in the background under a bright midday sun.',
    advisors: ['elena-vance'],
    views: '270-degree Aegean Sea panorama',
    address: 'Agios Ioannis Beach Hill, Mykonos 84600, Greece'
  },
  {
    id: 'etheria-manor',
    title: 'Etheria Manor',
    location: 'Zurich, Switzerland',
    price: 55000000,
    beds: 12,
    baths: 14,
    sqft: 22000,
    acres: 6.8,
    type: 'Mansions & Estates',
    badge: 'Architectural Gem',
    amenities: ['helipad', 'wine cellar', 'cinema', 'infinity pool'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgAzNqzzgD4eTwCUwO-5vaRjW6rV7QzTcHYNNP3cWxQF33EF87WMEo0Dp_88QpYrx4wMQEUY007jm08sUzQRLAvWrFIoNxr7P96FhQlrtNB_C3qBco86a4z5ZPYeFj3ieqwMPtkhibBck9oSHB1G2Z3wgldcx1wySKWQMLAJ954GvQ6vpossfGPT4sVdl-pImb6pJk8z_GC2wR3UM2PgLPVDhzVlO2ZwA3C0ScAIZlCtiYtraxjUzYPLU7a9UyveJcXRIt7eS9JY6I',
    desc: 'A grand European-style estate with a modern charcoal facade, nestled in a dense pine forest with a light mist. The driveway is lined with soft golden lanterns and pristine landscaping. The aesthetic is gothic modernism meets ultra-high-end luxury.',
    advisors: ['julian-sterling', 'elena-vance'],
    views: 'Lake Zurich and mountain horizon',
    address: 'Seestrasse 142, Kilchberg 8802, Switzerland'
  }
]

const initialState = {
  items: initialProperties,
  favorites: ['obsidian-zenith', 'obsidian-peak'], // default pre-saved properties for the member portal demo
  filters: {
    search: '',
    location: '',
    priceRange: [2000000, 60000000],
    propertyTypes: ['Mansions & Estates', 'Sky Penthouses', 'Private Villas'],
    amenities: []
  },
  sortBy: 'Price (High to Low)'
}

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const propertyId = action.payload
      if (state.favorites.includes(propertyId)) {
        state.favorites = state.favorites.filter(id => id !== propertyId)
      } else {
        state.favorites.push(propertyId)
      }
    },
    setSearch: (state, action) => {
      state.filters.search = action.payload
    },
    setLocation: (state, action) => {
      state.filters.location = action.payload
    },
    setPriceRange: (state, action) => {
      state.filters.priceRange = action.payload
    },
    togglePropertyType: (state, action) => {
      const type = action.payload
      if (state.filters.propertyTypes.includes(type)) {
        state.filters.propertyTypes = state.filters.propertyTypes.filter(t => t !== type)
      } else {
        state.filters.propertyTypes.push(type)
      }
    },
    toggleAmenity: (state, action) => {
      const amenity = action.payload.toLowerCase()
      if (state.filters.amenities.includes(amenity)) {
        state.filters.amenities = state.filters.amenities.filter(a => a !== amenity)
      } else {
        state.filters.amenities.push(amenity)
      }
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    clearFilters: (state) => {
      state.filters = {
        search: '',
        location: '',
        priceRange: [2000000, 60000000],
        propertyTypes: ['Mansions & Estates', 'Sky Penthouses', 'Private Villas'],
        amenities: []
      }
    },
    addListing: (state, action) => {
      state.items.push(action.payload)
    },
    deleteListing: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    updateListing: (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload }
      }
    }
  }
})

export const {
  toggleFavorite,
  setSearch,
  setLocation,
  setPriceRange,
  togglePropertyType,
  toggleAmenity,
  setSortBy,
  clearFilters,
  addListing,
  deleteListing,
  updateListing
} = listingsSlice.actions

export default listingsSlice.reducer
