import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import auth from '../lib/auth-helper.js'

function Navbar() {
  const navigate = useNavigate()
  useLocation()

  const jwt = auth.isAuthenticated()

  return (
    <nav className="navbar" aria-label="Main navigation">

      {/* my name and logo */}
      <NavLink to="/" className="brand">
        <div className="logo" aria-hidden="true">
          <span>C</span>
          <span className="logo-line"></span>
          <span>H</span>
        </div>

        <div className="brand-text">
          <span className="brand-name">CRYSTEL HILTON</span>

          <span className="brand-field">
            Digital Health • ENGINEERING • TECHNOLOGY
          </span>
        </div>
      </NavLink>

      {/* links */}
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/education">Education</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {!jwt && (
          <>
            <NavLink to="/signup">Sign Up</NavLink>
            <NavLink to="/signin" className="nav-signin">Sign In</NavLink>
          </>
        )}

        {jwt && (
          <>
            <NavLink to="/messages">Messages</NavLink>
            <span className="nav-user">
              {jwt.user.name}{auth.isAdmin() && ' (Admin)'}
            </span>
            <button
              type="button"
              className="nav-signout"
              onClick={() => auth.clearJWT(() => navigate('/'))}
            >
              Sign Out
            </button>
          </>
        )}
      </div>

    </nav>
  )
}

export default Navbar
