/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

import { signout } from './api-auth.js'

const auth = {
  isAuthenticated() {
    if (typeof window == 'undefined') return false
    if (sessionStorage.getItem('jwt'))
      return JSON.parse(sessionStorage.getItem('jwt'))
    else return false
  },

  isAdmin() {
    const jwt = this.isAuthenticated()
    return !!(jwt && jwt.user && jwt.user.role === 'Admin')
  },

  authenticate(jwt, cb) {
    if (typeof window !== 'undefined')
      sessionStorage.setItem('jwt', JSON.stringify(jwt))
    cb()
  },

  clearJWT(cb) {
    if (typeof window !== 'undefined') sessionStorage.removeItem('jwt')
    cb()
    signout().then(() => {
      document.cookie = 't=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    })
  },
}

export default auth
