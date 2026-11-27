/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { useState, useEffect } from 'react'
import auth from '../lib/auth-helper.js'
import { list, update, remove } from '../api/api-contact.js'

function Messages() {
  const [contacts, setContacts] = useState([])
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')

  const jwt = auth.isAuthenticated()
  const isAdmin = auth.isAdmin()

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    list(signal, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setError(data.error)
      } else {
        setContacts(data)
      }
    }).catch(() => {})

    return () => abortController.abort()
  }, [jwt.token])

  const handleChange = (event) => {
    const { name, value } = event.target
    setEditing({ ...editing, [name]: value })
  }

  const handleUpdate = (event) => {
    event.preventDefault()

    const contact = {
      firstname: editing.firstname,
      lastname: editing.lastname,
      email: editing.email,
      contactNumber: editing.contactNumber,
      message: editing.message
    }

    update({ contactId: editing._id }, { t: jwt.token }, contact).then((data) => {
      if (data && data.error) {
        setError(data.error)
      } else {
        setContacts(contacts.map((c) => (c._id === data._id ? data : c)))
        setEditing(null)
        setError('')
      }
    })
  }

  const handleDelete = (contact) => {
    if (!window.confirm(`Delete the message from ${contact.firstname} ${contact.lastname}?`)) return

    remove({ contactId: contact._id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setError(data.error)
      } else {
        setContacts(contacts.filter((c) => c._id !== contact._id))
      }
    })
  }

  return (
    <main className="messages-page">
      <section className="records-section">
        <div className="section-container">

          <p className="section-label">CONTACT MESSAGES</p>
          <h1>Messages</h1>

          {!isAdmin && (
            <p className="records-note">You can view the messages. Only the Admin can edit or delete them.</p>
          )}

          {error && <p className="form-error">{error}</p>}

          <div className="records-grid">
            {contacts.length === 0 && <p>No messages yet.</p>}

            {contacts.map((contact) => (
              <article className="record-card" key={contact._id}>

                {editing && editing._id === contact._id ? (
                  <form className="contact-form" onSubmit={handleUpdate}>
                    <div className="form-group">
                      <label htmlFor="firstname">First Name</label>
                      <input id="firstname" name="firstname" value={editing.firstname || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastname">Last Name</label>
                      <input id="lastname" name="lastname" value={editing.lastname || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" name="email" value={editing.email || ''} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contactNumber">Contact Number</label>
                      <input id="contactNumber" name="contactNumber" value={editing.contactNumber || ''} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea id="message" name="message" rows="4" value={editing.message || ''} onChange={handleChange} />
                    </div>
                    <div className="record-actions">
                      <button type="submit">Save</button>
                      <button type="button" className="record-cancel" onClick={() => setEditing(null)}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <h3>{contact.firstname} {contact.lastname}</h3>
                    <p className="record-meta">
                      {contact.email} {contact.contactNumber && `• ${contact.contactNumber}`}
                    </p>
                    <p>{contact.message}</p>

                    {isAdmin && (
                      <div className="record-actions">
                        <button type="button" onClick={() => setEditing(contact)}>Edit</button>
                        <button type="button" className="danger" onClick={() => handleDelete(contact)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}

              </article>
            ))}
          </div>

        </div>
      </section>
    </main>
  )
}

export default Messages
