import { configureStore } from '@reduxjs/toolkit'
import listingsReducer from './listingsSlice'
import bookingsReducer from './bookingsSlice'
import userReducer from './userSlice'

export const store = configureStore({
  reducer: {
    listings: listingsReducer,
    bookings: bookingsReducer,
    user: userReducer
  }
})
