import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentUser: {
    name: 'Alexander Vance',
    email: 'a.vance@xyzestates.com',
    phone: '+1 (310) 555-0102',
    role: 'admin', // default for high power demo, can switch to 'member' or 'guest'
    verificationLevel: 'Tier 1 (HNW Accredited)',
    biometricActive: true,
    weeklyMarketReports: true
  },
  activities: [
    { id: 'act1', text: 'Viewed "The Obsidian Zenith"', time: '2 hours ago' },
    { id: 'act2', text: 'Upcoming Visit: Malibu Estate', time: 'Tomorrow, 10:00 AM', highlight: true },
    { id: 'act3', text: 'Saved "Alpine Sanctuary"', time: 'Yesterday' },
    { id: 'act4', text: 'Profile Information Verified', time: '3 days ago' }
  ]
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserRole: (state, action) => {
      state.currentUser.role = action.payload
    },
    updateUserProfile: (state, action) => {
      state.currentUser = { ...state.currentUser, ...action.payload }
    },
    toggleBiometrics: (state) => {
      state.currentUser.biometricActive = !state.currentUser.biometricActive
    },
    toggleWeeklyReports: (state) => {
      state.currentUser.weeklyMarketReports = !state.currentUser.weeklyMarketReports
    },
    addActivity: (state, action) => {
      state.activities.unshift({
        id: 'act_' + Date.now(),
        text: action.payload,
        time: 'Just now'
      })
    },
    clearActivities: (state) => {
      state.activities = []
    }
  }
})

export const {
  setUserRole,
  updateUserProfile,
  toggleBiometrics,
  toggleWeeklyReports,
  addActivity,
  clearActivities
} = userSlice.actions

export default userSlice.reducer
