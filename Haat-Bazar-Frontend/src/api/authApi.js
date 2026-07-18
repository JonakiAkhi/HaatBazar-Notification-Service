import axiosClient from './axiosClient'

// These paths assume auth-service exposes /api/auth/register and
// /api/auth/login. If your teammate's actual auth-service uses different
// paths, update them here only.

export function registerUser(payload) {
  // payload: { name, email, password }
  return axiosClient.post('/api/auth/register', payload)
}

export function loginUser(payload) {
  // payload: { email, password }
  return axiosClient.post('/api/auth/login', payload)
}
