import { useState } from 'react'

function formatDate(value) {
  if (!value) return 'your chosen evening'
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return 'your chosen evening'
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

function getToday() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60 * 1000)
    .toISOString()
    .slice(0, 10)
}

export default function ReserveForm() {
  const [summary, setSummary] = useState(null)
  const today = getToday()

  function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setSummary(data)
  }

  if (summary) {
    return (
      <div className="form form--success" role="status" aria-live="polite">
        <span className="form__success-mark" aria-hidden="true" />
        <h3>Your request is in.</h3>
        <p className="form__success-copy">
          Thank you, {summary.name}. Our host will write to{' '}
          <strong>{summary.email}</strong> to confirm your reservation for{' '}
          <strong>{summary.party}</strong> on{' '}
          <strong>{formatDate(summary.date)}</strong>.
        </p>
        <p className="form__success-note">
          If the evening changes, call the house at{' '}
          <a href="tel:+14158340662">415-834-0662</a>.
        </p>
        <p className="form__success-demo">
          Preview only &mdash; no request has been sent.
        </p>
        <button
          type="button"
          className="form__reset"
          onClick={() => setSummary(null)}
        >
          Make another request
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <span className="form__seal" aria-hidden="true">
        <span>CF</span>
        <small>After dark</small>
      </span>
      <div className="form__head">
        <h3>Request a reservation</h3>
        <p>
          For larger parties, call the house directly. We will take it from
          there.
        </p>
      </div>

      <div className="form__grid">
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="field">
          <span>Date</span>
          <input type="date" name="date" min={today} required />
        </label>

        <label className="field">
          <span>Party size</span>
          <select name="party" defaultValue="2" required>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
            <option value="6">6 guests</option>
            <option value="7">7 guests</option>
            <option value="8">8 guests</option>
            <option value="More than 8">More than 8</option>
          </select>
        </label>

        <label className="field field--full">
          <span>Where you would like to sit</span>
          <select name="experience" defaultValue="Main floor" required>
            <option>Main floor</option>
            <option>Stage-side table</option>
            <option>VIP booth</option>
            <option>VIP room</option>
            <option>Skybox</option>
            <option>Bachelor or bachelorette party</option>
          </select>
        </label>

        <label className="field field--full">
          <span>Anything we should know?</span>
          <textarea
            name="notes"
            rows="3"
            placeholder="Birthdays, bachelor parties, a name we should remember."
          />
        </label>
      </div>

      <button type="submit" className="form__submit">
        Request a reservation
      </button>
      <p className="form__fine">
        You must be 18 or older. Valid photo ID is required at the door.
        Reservations are not confirmed until our host replies. This demo form
        does not send data.
      </p>
    </form>
  )
}
