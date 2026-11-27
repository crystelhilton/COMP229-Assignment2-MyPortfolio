/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { Navigate, useLocation } from 'react-router-dom'
import auth from './auth-helper'

const PrivateRoute = ({ children }) => {
  const location = useLocation()

  return auth.isAuthenticated() ? (
    children
  ) : (
    <Navigate to="/signin" state={{ from: location }} replace />
  )
}

export default PrivateRoute
