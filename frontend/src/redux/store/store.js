import { configureStore } from '@reduxjs/toolkit'

const store = configureStore({
  reducer: {
    // Add your slices here
    // auth: authReducer,
    // profile: profileReducer,
    // admin: adminReducer,
  },
})

export default store
