import axiosClient from './axiosClient'

export function getNotificationsForUser(email) {
  return axiosClient.get(`/api/notifications?email=${email}`)
}
export function sendNotification(payload) {
  // payload: { userId, type, message, channel }
  return axiosClient.post('/api/notifications', payload)
}
