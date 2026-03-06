import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../../redux/slices/authSlice'
import { authService } from '../../services/authService'
import toast from 'react-hot-toast'

const GoogleLoginButton = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await authService.googleLogin(credentialResponse.credential)
      dispatch(loginSuccess(response.data))
      toast.success('Google login successful!')
      navigate('/profile')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Google login failed')
    }
  }

  const handleGoogleError = () => {
    toast.error('Google login failed')
  }

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={handleGoogleError}
      useOneTap
    />
  )
}

export default GoogleLoginButton
