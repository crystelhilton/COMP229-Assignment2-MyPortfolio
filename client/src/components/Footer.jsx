import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'

function Footer() {
  return (
    <footer>
      {/* copyright */}
      <p>© 2026 Crystel Hilton. All rights reserved.</p>

      {/* sign in and sign up links */}
      {!auth.isAuthenticated() && (
        <div className="footer-links">
          <Link to="/signin" className="footer-admin">Sign In</Link>
          <Link to="/signup" className="footer-admin">Sign Up</Link>
        </div>
      )}
    </footer>
  )
}

export default Footer
