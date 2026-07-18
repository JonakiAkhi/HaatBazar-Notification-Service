import axios from 'axios'

// All backend calls go through the API Gateway, NOT directly to individual
// microservices. The gateway forwards each request to the right service
// (auth-service, Product-service, notification-service, etc).
//
// If your team's gateway runs on a different port, change it here only —
// every page in this app imports this one client.
const API_BASE_URL = 'http://localhost:8085'

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach the saved JWT token (if the user is logged in) to every request.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('haatbazar_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default axiosClient
