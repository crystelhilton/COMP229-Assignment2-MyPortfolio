/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import auth from '../lib/auth-helper.js'
import { signin } from '../lib/api-auth.js'

function Signin() {
  const location = useLocation()

  const [values, setValues] = useState({
    email: '',
    password: '',
    error: '',
    redirectToReferrer: false
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const user = {
      email: values.email || undefined,
      password: values.password || undefined
    }

    signin(user).then((data) => {
      if (!data || data.error) {
        setValues({ ...values, error: data ? data.error : 'Could not sign in' })
      } else {
        auth.authenticate(data, () => {
          setValues({ ...values, error: '', redirectToReferrer: true })
        })
      }
    })
  }

  const from = location.state?.from?.pathname || '/'
  if (values.redirectToReferrer) {
    return <Navigate to={from} />
  }

  return (
    <main className="auth-page">
      <section className="section-container">
        <div className="auth-card">

          <p className="section-label">WELCOME BACK</p>
          <h1>Sign In</h1>

          <form className="contact-form" onSubmit={handleSubmit}>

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
                required
              />
            </div>

            {values.error && <p className="form-error">{values.error}</p>}

            <div className="form-submit-area">
              <button type="submit" className="contact-submit">
                Sign In
              </button>
              <p>
                No account yet? <Link to="/signup">Sign Up</Link>
              </p>
            </div>

          </form>

        </div>
      </section>
    </main>
  )
}

export default Signin
