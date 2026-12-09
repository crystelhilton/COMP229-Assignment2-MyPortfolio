import { Link } from 'react-router-dom'
import auth from '../lib/auth-helper.js'

function Footer() {
  return (
    <footer>
      {/* copyright */}
      <p>© 2026 Crystel Hilton. All rights reserved.</p>

      {/* sign in is only for me (admin) */}
      {!auth.isAuthenticated() && (
        <Link to="/signin" className="footer-admin">
          Admin sign in
        </Link>
      )}
    </footer>
  )
}

export default Footer
