
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import DigitalTicket from '../components/DigitalTicket'

const readBookings = () => {
  try {
    const storedBookings = JSON.parse(localStorage.getItem('vibeBookings'))
    return Array.isArray(storedBookings) ? storedBookings : []
  } catch {
    return []
  }
}

function MyTickets() {
  const { showToast } = useToast()
  const { user, isAuthenticated } = useAuth()

  const [bookings, setBookings] = useState(readBookings)
  const [activeTab, setActiveTab] = useState('CONFIRMED')
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [selectedDelete, setSelectedDelete] = useState(null)

  if (!isAuthenticated || !user?.email) {
    return <Navigate to="/login" replace />
  }

  const userEmail = user.email.trim().toLowerCase()

  const userBookings = bookings.filter(
    (booking) => booking.userEmail === userEmail,
  )

  const filteredBookings = userBookings.filter(
    (booking) => booking.status === activeTab,
  )

  const handleCancel = () => {
    if (!selectedBooking) return

    const updatedBookings = bookings.map((booking) =>
      booking.bookingId === selectedBooking.bookingId
        ? { ...booking, status: 'CANCELLED' }
        : booking,
    )

    localStorage.setItem('vibeBookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
    setSelectedBooking(null)
    showToast('Ticket cancelled successfully!')
  }

  const handleDelete = (booking) => {
    setSelectedDelete(booking)
  }

  const confirmDelete = () => {
    if (!selectedDelete) return

    const updatedBookings = bookings.filter(
      (item) => item.bookingId !== selectedDelete.bookingId,
    )

    localStorage.setItem('vibeBookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
    setSelectedDelete(null)
    showToast('Ticket deleted successfully!')
  }

  return (
    <div className="my-tickets-page">
      <div className="container my-tickets-wrap">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'My Tickets' },
          ]}
        />

        <header className="my-tickets-header">
          <div>
            <p className="section-label">Your VIBE collection</p>
            <h1>My Tickets</h1>
            <p>Manage your confirmed and cancelled bookings.</p>
          </div>
        </header>

        <div className="ticket-tabs">
          <button
            type="button"
            className={activeTab === 'CONFIRMED' ? 'active' : ''}
            onClick={() => setActiveTab('CONFIRMED')}
          >
            Confirmed ({userBookings.filter((b) => b.status === 'CONFIRMED').length})
          </button>

          <button
            type="button"
            className={activeTab === 'CANCELLED' ? 'active' : ''}
            onClick={() => setActiveTab('CANCELLED')}
          >
            Cancelled ({userBookings.filter((b) => b.status === 'CANCELLED').length})
          </button>
        </div>

        {filteredBookings.length > 0 ? (
          <div className="my-tickets-list">
            {filteredBookings.map((booking) => (
              <div className="managed-ticket" key={booking.bookingId}>
                <DigitalTicket booking={booking} compact />

                {activeTab === 'CONFIRMED' && (
                  <button
                    type="button"
                    className="cancel-ticket-button"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    Cancel Ticket
                  </button>
                )}

                {activeTab === 'CANCELLED' && (
                  <button
                    type="button"
                    className="cancel-ticket-button"
                    onClick={() => handleDelete(booking)}
                  >
                    Delete Ticket
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <section className="tickets-empty-state">
            <div className="empty-ticket-mark" aria-hidden="true">V</div>
            <p className="section-label">Your collection</p>
            <h2>
              {activeTab === 'CONFIRMED'
                ? 'No confirmed tickets'
                : 'No cancelled tickets'}
            </h2>
            <p>
              {activeTab === 'CONFIRMED'
                ? 'Your confirmed event tickets will appear here.'
                : 'Your cancelled bookings will appear here.'}
            </p>

            {activeTab === 'CONFIRMED' && (
              <Link to="/concerts" className="primary-btn">
                Explore Concerts <span aria-hidden="true">→</span>
              </Link>
            )}
          </section>
        )}
      </div>

      {selectedBooking && (
        <div className="cancel-modal-overlay">
          <section
            className="cancel-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
          >
            <h2 id="cancel-modal-title">Cancel Ticket?</h2>
            <p>
              Are you sure you want to cancel your booking for{' '}
              <strong>{selectedBooking.eventName}</strong>?
            </p>

            <div className="cancel-modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setSelectedBooking(null)}
              >
                Keep Ticket
              </button>

              <button
                type="button"
                className="cancel-ticket-button"
                onClick={handleCancel}
              >
                Yes, Cancel
              </button>
            </div>
          </section>
        </div>
      )}

      {selectedDelete && (
        <div className="cancel-modal-overlay">
          <section
            className="cancel-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <h2 id="delete-modal-title">Delete Ticket?</h2>
            <p>
              Are you sure you want to permanently delete your ticket for{' '}
              <strong>{selectedDelete.eventName}</strong>?
            </p>

            <div className="cancel-modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setSelectedDelete(null)}
              >
                Keep Ticket
              </button>

              <button
                type="button"
                className="cancel-ticket-button"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default MyTickets
