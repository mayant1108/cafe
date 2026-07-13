import { useState } from 'react'
import toast from 'react-hot-toast'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import { usePageMeta } from '../hooks/usePageMeta'

const initialState = {
  name: '',
  phone: '',
  email: '',
  guests: '',
  date: '',
  time: '',
  message: '',
}

export default function Reservation() {
  const [form, setForm] = useState(initialState)
  usePageMeta('Reservation | Aura Cafe House', 'Book a premium table reservation at Aura Cafe House.')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!form.name || !form.phone || !form.email || !form.guests || !form.date || !form.time) {
      toast.error('Please fill all required reservation details.')
      return
    }

    toast.success('Reservation request received. Our team will contact you shortly.')
    setForm(initialState)
  }

  return (
    <main>
      <PageHero
        badge="Reservation"
        title="Reserve a table for an elevated cafe experience."
        text="Private catch-ups, tasting sessions, brunch gatherings, and evening dates deserve a beautiful table."
        image="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section">
        <div className="shell reservation-grid">
          <div>
            <SectionHeading eyebrow="Book your visit" title="Luxury booking form with clean validation and polished presentation." text="Share your preferred date, time, and guest count. We will prepare the space around your moment." />
          </div>

          <form className="reservation-form" onSubmit={onSubmit}>
            <div className="form-grid">
              <input aria-label="Full name" placeholder="Full name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              <input aria-label="Phone number" placeholder="Phone number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
              <input aria-label="Email address" type="email" placeholder="Email address" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
              <input aria-label="Guests" type="number" min="1" placeholder="Guests" value={form.guests} onChange={(event) => setForm({ ...form, guests: event.target.value })} />
              <input aria-label="Reservation date" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
              <input aria-label="Reservation time" type="time" value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} />
            </div>
            <textarea aria-label="Special request or message" rows="5" placeholder="Special request or message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
            <button className="button button-solid" type="submit">
              Confirm Reservation
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

