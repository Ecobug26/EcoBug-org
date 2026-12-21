const API_URL = process.env.NEXT_PUBLIC_API_URL

function clearStoredAuth() {
  if (typeof window === 'undefined') return
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
  localStorage.removeItem('email')
}

export async function refreshAccessToken(): Promise<string | null> {
  if (!API_URL || typeof window === 'undefined') return null

  const refreshToken = localStorage.getItem('refreshToken')
  if (!refreshToken) return null

  try {
    const response = await fetch(`${API_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.ok) {
      const errorText = await response.text().catch(() => '')
      clearStoredAuth()

      if (response.status === 401 && errorText.includes('SESSION_REVOKED')) {
        window.location.href = '/auth/login?reason=device_switched'
      }

      return null
    }

    const data = await response.json()

    if (!data.accessToken || !data.refreshToken) {
      clearStoredAuth()
      return null
    }

    localStorage.setItem('accessToken', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)

    return data.accessToken
  } catch (error) {
    console.error('Token refresh failed:', error)
    return null
  }
}

export async function getCurrentUser() {
  if (!API_URL || typeof window === 'undefined') return null

  let token = localStorage.getItem('accessToken')
  if (!token) return null

  try {
    let response = await fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })

    if (response.status === 401) {
      const errorBody = await response.clone().json().catch(() => null)
      if (errorBody?.error === 'SESSION_REVOKED') {
        clearStoredAuth()
        window.location.href = '/auth/login?reason=device_switched'
        return null
      }

      token = await refreshAccessToken()
      if (!token) return null

      response = await fetch(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })

      if (response.status === 401) {
        const retryBody = await response.clone().json().catch(() => null)
        if (retryBody?.error === 'SESSION_REVOKED') {
          clearStoredAuth()
          window.location.href = '/auth/login?reason=device_switched'
          return null
        }
      }
    }

    if (!response.ok) return null

    return await response.json()
  } catch (error) {
    console.error('Unable to fetch current user:', error)
    return null
  }
}

export async function logoutUser() {
  if (!API_URL || typeof window === 'undefined') return

  const token = localStorage.getItem('accessToken')
  if (token) {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch {
      // Ignore network errors and clear local session anyway
    }
  }

  clearStoredAuth()
  window.location.href = '/auth/login'
}