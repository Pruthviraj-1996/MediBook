import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'

const notificationData = [
  {
    id: 1,
    type: 'Appointment',
    title: 'Appointment confirmed',
    message: 'Priya Sharma confirmed her Cardiology appointment.',
    time: '10 minutes ago',
    status: 'New',
  },
  {
    id: 2,
    type: 'Laboratory',
    title: 'Lab report approved',
    message: 'Complete Blood Count is ready for review.',
    time: '25 minutes ago',
    status: 'New',
  },
  {
    id: 3,
    type: 'Prescription',
    title: 'Prescription ready',
    message: 'Prescription for John Doe is ready at Pharmacy.',
    time: '40 minutes ago',
    status: 'New',
  },
  {
    id: 4,
    type: 'Billing',
    title: 'Invoice generated',
    message: 'Invoice INV-9004 has been generated.',
    time: '1 hour ago',
    status: 'Read',
  },
  {
    id: 5,
    type: 'Pharmacy',
    title: 'Low stock alert',
    message: 'Amoxicillin 500mg is below reorder level.',
    time: '2 hours ago',
    status: 'Read',
  },
  {
    id: 6,
    type: 'Appointment',
    title: 'Appointment reminder',
    message: 'John Doe has a follow-up appointment tomorrow.',
    time: '3 hours ago',
    status: 'Read',
  },
]

function Notifications() {
  const [notifications, setNotifications] = useState(notificationData)
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? notifications
      : notifications.filter((item) => item.type === filter)

  function markAllRead() {
    setNotifications(
      notifications.map((item) => ({
        ...item,
        status: 'Read',
      }))
    )
  }

  function markRead(id) {
    setNotifications(
      notifications.map((item) =>
        item.id === id
          ? { ...item, status: 'Read' }
          : item
      )
    )
  }

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Hospital events and workflow updates."
        action={
          <button
            className="secondary-button"
            onClick={markAllRead}
          >
            Mark all as read
          </button>
        }
      />

      <div className="notification-filters">
        {['All', 'Appointment', 'Laboratory', 'Prescription', 'Billing', 'Pharmacy'].map(
          (item) => (
            <button
              key={item}
              className={
                filter === item
                  ? 'notification-filter active'
                  : 'notification-filter'
              }
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          )
        )}
      </div>

      <section className="panel">
        <div className="notification-list">
          {filtered.map((notification) => (
            <div
              className={
                notification.status === 'New'
                  ? 'notification-item unread'
                  : 'notification-item'
              }
              key={notification.id}
            >
              <div className="notification-type">
                {notification.type === 'Appointment' && '📅'}
                {notification.type === 'Laboratory' && '🧪'}
                {notification.type === 'Prescription' && '💊'}
                {notification.type === 'Billing' && '₹'}
                {notification.type === 'Pharmacy' && '⚠'}
              </div>

              <div className="notification-content">
                <strong>{notification.title}</strong>

                <p>{notification.message}</p>

                <span>{notification.time}</span>
              </div>

              <div className="notification-action">
                <StatusBadge value={notification.status} />

                {notification.status === 'New' && (
                  <button
                    className="table-action"
                    onClick={() => markRead(notification.id)}
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Notifications