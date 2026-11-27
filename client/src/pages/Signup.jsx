/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { create } from '../api/api-user.js'

function Signup() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    error: '',
    open: false
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined
    }

    create(user).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error })
      } else {
        setValues({ ...values, error: '', open: true })
      }
    })
  }

  return (
    <main className="auth-page">
      <section className="section-container">
        <div className="auth-card">

          <p className="section-label">CREATE AN ACCOUNT</p>
          <h1>Sign Up</h1>

          {values.open ? (
            <div className="form-success">
              <p>New account successfully created.</p>
              <Link to="/signin" className="contact-submit">
                Sign In
              </Link>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                  required
                />
              </div>

              {values.error && <p className="form-error">{values.error}</p>}

              <div className="form-submit-area">
                <button type="submit" className="contact-submit">
                  Sign Up
                </button>
                <p>
                  Already have an account? <Link to="/signin">Sign In</Link>
                </p>
              </div>

            </form>
          )}

        </div>
      </section>
    </main>
  )
}

export default Signup
