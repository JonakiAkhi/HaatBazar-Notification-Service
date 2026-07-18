import { useEffect, useState } from 'react'
import { getNotificationsForUser } from '../api/notificationApi'
import { useAuth } from '../context/AuthContext'

export default function Notifications() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const email = user?.email || 'test@gmail.com'
    getNotificationsForUser(email)
      .then((res) => setNotifications(res.data))
      .catch(() =>
        setError('Could not load notifications. Is notification-service running?')
      )
      .finally(() => setLoading(false))
  }, [user])

  if (loading) {
    return <p className="text-center py-16 text-ink/60">Loading notifications...</p>
  }

  if (error) {
    return <p className="text-center py-16 text-red-600">{error}</p>
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl mb-6">Notifications</h1>
      {notifications.length === 0 ? (
        <p className="text-ink/60">No notifications yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {notifications.map((note) => (
            <div
              key={note.id}
              className="bg-white border border-ink/10 rounded-lg px-4 py-3"
            >
              <div className="flex items-center justify-between text-xs text-ink/40 mb-1">
                <span>{note.subject}</span>
                <span>{new Date(note.sentAt).toLocaleString()}</span>
              </div>
              <p>{note.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}