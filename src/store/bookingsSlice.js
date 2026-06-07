import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  bookings: [
    {
      id: 'b1',
      propertyId: 'aurelian-heights',
      propertyName: 'Aurelian Heights',
      location: 'Bel Air, Los Angeles',
      date: 'October 06, 2026', // Updated year to match context
      time: '09:00 AM',
      visitorName: 'Alexander Sterling',
      email: 'a.sterling@private.com',
      phone: '+1 (310) 555-8899',
      interest: 'Scheduling a Viewing',
      notes: 'Requiring absolute privacy during showing.'
    }
  ]
}

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking: (state, action) => {
      state.bookings.push({
        id: 'b_' + Date.now(),
        ...action.payload
      })
    },
    cancelBooking: (state, action) => {
      state.bookings = state.bookings.filter(b => b.id !== action.payload)
    }
  }
})

export const { addBooking, cancelBooking } = bookingsSlice.actions
export default bookingsSlice.reducer
