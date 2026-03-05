import api from './api'

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  
  register: (userData) => api.post('/auth/register', userData),
  
  googleLogin: (tokenId) => api.post('/auth/google', { tokenId }),
  
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  
  verifyOtp: (email, otp) => api.post('/auth/verify-otp', { email, otp }),
  
  resetPassword: (email, password) => api.post('/auth/reset-password', { email, password }),
  
  logout: () => api.post('/auth/logout'),
}
