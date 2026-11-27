/*
 * Crystel Hilton
 * Student ID: 301538750
 * Course: Web Application Development
 * Course Code: 229  SEC: 001
 * Fall Semester 2026
 */

const signin = async (user) => {
  try {
    const response = await fetch('/auth/signin/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(user),
    })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

const signout = async () => {
  try {
    const response = await fetch('/auth/signout/', { method: 'GET' })
    return await response.json()
  } catch (err) {
    console.log(err)
  }
}

export { signin, signout }
