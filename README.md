# ⚜️ XYZ Estates - Luxury Real Estate Platform

> **Elevating the standard of luxury real estate through architectural passion and unparalleled client service.**

XYZ Estates is a premium, responsive React JS single-page application (SPA) designed for the ultra-high-net-worth (UHNW) real estate market. The application is built around the **"Obsidian & Gold"** design system, combining editorial serif typography, deep frosted glass surfaces, metallic accents, and fluid motion transitions to simulate the experience of a private digital gallery.

---

## 💎 Design System & Brand Identity

The brand aesthetic, **Modern Luxury with Glassmorphism**, is built default-dark to ensure maximum contrast and visual focus for property imagery:
* **Primary (Metallic Gold):** `#f2ca50` / `#d4af37` — Used for high-intent actions, key highlights, and premium signifiers.
* **Secondary (Champagne):** `#d3c5ad` — Soft, warm white for secondary details, borders, and readability.
* **Neutral (Obsidian & Charcoal):** `#0A0A0A` / `#1A1A1A` — The base canvas and elevated surface containers.
* **Typography:** **Playfair Display** (Vogue-like serif authority for property titles/headings) matched with **Inter** (clean architectural sans-serif for functional data and body elements).

---

## 🌟 Core Features

### 1. 🏡 Landing Page (Bespoke Hero Entrance)
* Parameterized estate search queries (location, price thresholds, property type) that set global Redux filter states and transition smoothly to the listings catalog.
* Curated showcase, animated stats counters, client testimonials, and direct concierge inquiry links.

### 2. 🔍 Interactive Listings Portal
* Real-time sidebar filter controls (bed/bath counts, price range sliders, property type tags, and amenities checkboxes).
* Reactive grid columns that adjust dynamically across mobile, tablet, and desktop viewports.
* Favorite bookmark toggle buttons synced instantly with member portal data.

### 3. 🗺️ Property Details & Custom SVG Map
* Detailed spec sheets, full-screen galleries, and simulated virtual tour launchers.
* **Topographic Custom Map:** Built entirely using native SVG wave layers and glowing gold markers with pulsating radar loops. Hovering over a marker opens a glass metadata tooltip showing the address.
* Secure inquiry forms with agreement checkbox validation.

### 4. 📆 Bespoke Advisors Directory
* Showcases elite global advisors (Elena Vance, Julian Sterling, Sophia Laurent, Marcus Thorn).
* Filter advisors by region (All Regions, North America, Europe, Asia-Pacific).
* **Inline Consultation Modal:** Schedule a private session directly from the advisor's card. Confirming a booking maps it instantly to the Redux store.

### 5. 🛡️ Accredited Member Portal (Dashboard)
* Displays accredited client tier badges, user profile settings, and Concierge quick-calls.
* Lists all pre-saved favorites and displays confirmed showing appointments chronologically.

### 6. 📊 Admin Portfolio System Analytics
* Performance trackers displaying Total Portfolio Value ($4.2B), active listing counters, pending inquiries, and closing durations.
* Bar chart visualizations for monthly market interest and top-performing agent leaderboards.
* **Active Portfolio Spreadsheet:** A tabular database grid featuring viewing toggles, deletion triggers, and an interactive **Sliding Form Drawer** to dynamically add new luxury listings or edit existing records.

### 7. 🚀 Seamless SPA UX Utilities
* **Scroll Reset component (`<ScrollToTop />`):** Listens to React Router location changes and automatically resets the window scroll position to the top, countering typical SPA scroll retention.
* **Framer Motion Micro-interactions:** Smooth page transitions (`AnimatePresence` mode `wait`), button hover scale-ups, and bounce curves.
* **Touch-Friendly Targets:** Enlarged targets exceeding 44x44px for a premium mobile browsing experience.

---

## 🛠️ Technology Stack & Dependencies

* **Bundler & Build Tool:** [Vite](https://vitejs.dev/)
* **Core Library:** [React JS (v18)](https://react.dev/)
* **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) (Slices: `listings`, `bookings`, `user`)
* **Styling & Theme:** [Tailwind CSS (v3)](https://tailwindcss.com/)
* **Routing:** [React Router DOM (v6)](https://reactrouter.com/en/main)
* **Animations:** [Framer Motion (v11)](https://www.framer.com/motion/)
* **Icons:** [Lucide React](https://lucide.dev/)

---

## 🗂️ Workspace Directory Layout

```bash
/src
 ├── /components          # Shared layouts & elements
 │    ├── Navbar.jsx      # Vertical scroll-reactive navbar with role selectors
 │    ├── Footer.jsx      # Corporate index links, branches & social handles
 │    ├── GlassCard.jsx   # Backdrop-blur wrapper with champagne border-gradient
 │    └── ScrollToTop.jsx # Navigation scroll listener utility
 ├── /store               # Redux state architecture
 │    ├── index.js        # Configures slice reducers
 │    ├── listingsSlice.js# Master properties database, filters & sorting methods
 │    ├── bookingsSlice.js# Scheduled showings list appointments
 │    └── userSlice.js    # Profiles, authentication details & logs
 ├── /pages               # Route canvases
 │    ├── LandingPage.jsx
 │    ├── ListingsPage.jsx
 │    ├── PropertyDetailsPage.jsx
 │    ├── SchedulePage.jsx
 │    ├── ContactPage.jsx
 │    ├── AdvisorsPage.jsx
 │    ├── MemberDashboard.jsx
 │    └── AdminDashboard.jsx
 ├── App.jsx              # Routing configurations & Framer Motion PageWrapper
 ├── main.jsx             # DOM mounting with Redux Provider & BrowserRouter
 └── index.css            # Custom glassmorphic utilities & Tailwind definitions
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Install Dependencies
Run the package installer from the root directory:
```bash
npm install
```

### 2. Launch Development Server
Start the local server (hosted at `http://localhost:3000/`):
```bash
npm run dev
```

### 3. Build for Production
To build the production bundle and optimize asset compression:
```bash
npm run build
```

### 4. Preview Production Build
Spin up a local server to test the production build locally:
```bash
npm run preview
```

---

## ⚜️ Design Philosophy

Whitespace is treated as a luxury. Standard paddings are open and deliberate to prevent the UI from feeling cluttered. Borders utilize extremely fine, low-opacity strokes, and depth is achieved via frosted gradients rather than generic drop shadows. 

*Designed for the exceptional.*
