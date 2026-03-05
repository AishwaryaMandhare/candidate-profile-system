import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { Provider } from 'react-redux'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { Toaster } from 'react-hot-toast'
import store from './redux/store/store'

function App() {
  return (
    <Provider store={store}>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Toaster position="top-right" />
            <h1 className="text-4xl font-bold text-center py-10 text-blue-600">
              Candidate Profile System
            </h1>
            {/* Routes will be added here */}
          </div>
        </Router>
      </GoogleOAuthProvider>
    </Provider>
  )
}

export default App
