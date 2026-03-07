import api from './api'

export const profileService = {
  createProfile: (profileData) => api.post('/profile', profileData),
  
  getProfile: () => api.get('/profile'),
  
  updateProfile: (profileData) => api.put('/profile', profileData),
  
  downloadPDF: () => api.get('/profile/download', { responseType: 'blob' }),
}
