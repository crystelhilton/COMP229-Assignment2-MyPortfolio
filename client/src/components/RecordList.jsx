/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { useState, useEffect } from 'react'
import auth from '../lib/auth-helper.js'

const emptyForm = {
  title: '',
  firstname: '',
  lastname: '',
  email: '',
  completion: '',
  description: ''
}

function RecordList({ label, api }) {
  const [records, setRecords] = useState([])
  const [values, setValues] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const jwt = auth.isAuthenticated()
  const isAdmin = auth.isAdmin()

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    api.list(signal).then((data) => {
      if (data && data.error) {
        setError(data.error)
      } else {
        setRecords(data)
      }
    }).catch(() => {})

    return () => abortController.abort()
  }, [api])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  const clearForm = () => {
    setValues(emptyForm)
    setEditingId(null)
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const item = {
      title: values.title,
      firstname: values.firstname,
      lastname: values.lastname,
      email: values.email || undefined,
      completion: values.completion || undefined,
      description: values.description
    }

    if (editingId) {
      api.update({ [api.idName]: editingId }, { t: jwt.token }, item).then((data) => {
        if (data && data.error) {
          setError(data.error)
        } else {
          setRecords(records.map((r) => (r._id === editingId ? data : r)))
          clearForm()
        }
      })
    } else {
      api.create(item, { t: jwt.token }).then((data) => {
        if (data && data.error) {
          setError(data.error)
        } else {
          setRecords([...records, data[api.objectName]])
          clearForm()
        }
      })
    }
  }

  const handleEdit = (record) => {
    setEditingId(record._id)
    setError('')
    setValues({
      title: record.title || '',
      firstname: record.firstname || '',
      lastname: record.lastname || '',
      email: record.email || '',
      completion: record.completion ? record.completion.substring(0, 10) : '',
      description: record.description || ''
    })
  }

  const handleDelete = (record) => {
    if (!window.confirm(`Delete "${record.title}"?`)) return

    api.remove({ [api.idName]: record._id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        setError(data.error)
      } else {
        setRecords(records.filter((r) => r._id !== record._id))
      }
    })
  }

  return (
    <section className="records-section">
      <div className="section-container">

        <p className="section-label">{label.toUpperCase()} RECORDS</p>
        <h2>{label} records from the database</h2>

        {!jwt && (
          <p className="records-note">Sign in as the Admin to add, edit or delete records.</p>
        )}

        <div className="records-grid">
          {records.length === 0 && <p>No records yet.</p>}

          {records.map((record) => (
            <article className="record-card" key={record._id}>
              <h3>{record.title}</h3>

              {record.completion && (
                <p className="record-date">
                  Completed: {new Date(record.completion).toLocaleDateString('en-CA', { timeZone: 'UTC' })}
                </p>
              )}

              <p>{record.description}</p>

              {(record.firstname || record.lastname) && (
                <p className="record-meta">
                  {record.firstname} {record.lastname} {record.email && `• ${record.email}`}
                </p>
              )}

              {isAdmin && (
                <div className="record-actions">
                  <button type="button" onClick={() => handleEdit(record)}>Edit</button>
                  <button type="button" className="danger" onClick={() => handleDelete(record)}>
                    Delete
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {isAdmin && (
          <form className="contact-form record-form" onSubmit={handleSubmit}>
            <h3>{editingId ? `Edit ${label}` : `Add ${label}`}</h3>

            <div className="form-group">
              <label htmlFor={`${label}-title`}>Title</label>
              <input id={`${label}-title`} name="title" value={values.title} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`${label}-firstname`}>First Name</label>
                <input id={`${label}-firstname`} name="firstname" value={values.firstname} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor={`${label}-lastname`}>Last Name</label>
                <input id={`${label}-lastname`} name="lastname" value={values.lastname} onChange={handleChange} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`${label}-email`}>Email</label>
                <input type="email" id={`${label}-email`} name="email" value={values.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor={`${label}-completion`}>Completion</label>
                <input type="date" id={`${label}-completion`} name="completion" value={values.completion} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor={`${label}-description`}>Description</label>
              <textarea id={`${label}-description`} name="description" rows="4" value={values.description} onChange={handleChange} />
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-submit-area">
              <button type="submit" className="contact-submit">
                {editingId ? 'Update' : 'Add'}
              </button>
              {editingId && (
                <button type="button" className="record-cancel" onClick={clearForm}>Cancel</button>
              )}
            </div>
          </form>
        )}

        {!isAdmin && error && <p className="form-error">{error}</p>}

      </div>
    </section>
  )
}

export default RecordList
