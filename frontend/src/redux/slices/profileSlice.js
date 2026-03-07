import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  profile: null,
  loading: false,
  error: null,
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    profileStart: (state) => {
      state.loading = true
      state.error = null
    },
    profileSuccess: (state, action) => {
      state.loading = false
      state.profile = action.payload
    },
    profileFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
    clearProfile: (state) => {
      state.profile = null
      state.error = null
    },
  },
})

export const { profileStart, profileSuccess, profileFailure, clearProfile } = profileSlice.actions
export default profileSlice.reducer
