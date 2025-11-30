/* Utilities for localStorage operations: users, sessions, achievements */

const USERS_KEY = 'sea_users'
const ACHIEVEMENTS_KEY = 'sea_achievements'
const SESSION_KEY = 'sea_session'

function safeParse(v) {
  try {
    return JSON.parse(v || 'null') || []
  } catch (e) {
    return []
  }
}

export function getUsers() {
  return safeParse(localStorage.getItem(USERS_KEY))
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users || []))
}

export function addUser(user) {
  if (!user.email || !user.password || !user.role) {
    console.error('Missing required user fields:', user)
    throw new Error('Missing required user fields')
  }

  const users = getUsers()
  
  // Clean and normalize the user data
  const cleanUser = {
    ...user,
    email: user.email.toLowerCase().trim(),
    name: user.name?.trim() || '',
    role: user.role,
    password: String(user.password).trim(), // Trim password on storage
    createdAt: new Date().toISOString()
  }
  
  // Check for existing user
  const existingUser = users.find(u => 
    u.email.toLowerCase().trim() === cleanUser.email && 
    u.role === cleanUser.role
  )
  
  if (existingUser) {
    console.error('User already exists:', existingUser)
    throw new Error('User already exists')
  }
  
  users.push(cleanUser)
  saveUsers(users)
  
  // Debug log
  console.log('Added new user:', cleanUser)
  console.log('Current users:', users)
  
  return cleanUser
}

export function findUser(email, role) {
  const users = getUsers()
  // Debug log
  console.log('Finding user:', { email, role })
  console.log('Available users:', users)
  return users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role)
}

export function authenticateUser(email, password, role) {
  if (!email || !password || !role) {
    console.log('Missing required fields:', { email, password, role })
    return null
  }

  email = email.toLowerCase().trim()
  const users = getUsers()
  
  // Debug log
  console.log('Authenticating user:', { email, role })
  console.log('All users:', users)
  // Normalize password for comparison (trim only)
  const normalizedPassword = String(password).trim()

  const user = users.find(u => 
    u.email.toLowerCase().trim() === email && 
    u.role === role && 
    String(u.password || '').trim() === normalizedPassword
  )

  if (user) {
    console.log('User authenticated successfully:', user)
    return user
  }
  
  // If no match, log more details to help debug
  const userWithEmail = users.find(u => u.email.toLowerCase().trim() === email)
  if (!userWithEmail) {
    console.log('No user found with this email')
  } else if (userWithEmail.role !== role) {
    console.log('User found but wrong role:', userWithEmail.role)
  } else {
    console.log('Password does not match (stored password length:', String(userWithEmail.password || '').length + ')')
  }
  
  return null
}

export function getAchievements() {
  return safeParse(localStorage.getItem(ACHIEVEMENTS_KEY))
}

export function saveAchievements(list) {
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(list || []))
}

export function addAchievement(item) {
  const list = getAchievements()
  list.push(item)
  saveAchievements(list)
}

export function updateAchievement(id, updates) {
  const list = getAchievements()
  const i = list.findIndex(a => a.id === id)
  if (i === -1) return false
  list[i] = { ...list[i], ...updates }
  saveAchievements(list)
  return true
}

export function deleteAchievement(id) {
  const list = getAchievements()
  const next = list.filter(a => a.id !== id)
  saveAchievements(next)
}

export function getAchievementsForStudent(email) {
  const list = getAchievements()
  return list.filter(a => a.studentEmail === email)
}

const SAVED_CREDENTIALS_KEY = 'sea_saved_credentials'

const APPLICATIONS_KEY = 'event_applications'

// Save credentials for auto-login
export function saveCredentials(email, role, rememberMe) {
  try {
    if (rememberMe) {
      localStorage.setItem(SAVED_CREDENTIALS_KEY, JSON.stringify({ email, role }))
    } else {
      localStorage.removeItem(SAVED_CREDENTIALS_KEY)
    }
  } catch (e) {
    console.error('Failed to save credentials:', e)
  }
}

// Get saved credentials
export function getSavedCredentials() {
  try {
    const saved = localStorage.getItem(SAVED_CREDENTIALS_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (e) {
    return null
  }
}

// Clear saved credentials
export function clearSavedCredentials() {
  localStorage.removeItem(SAVED_CREDENTIALS_KEY)
}

export function setSession(sessionObj) {
  if (!sessionObj.email || !sessionObj.role) {
    console.error('Invalid session object:', sessionObj)
    throw new Error('Invalid session data')
  }

  const session = {
    ...sessionObj,
    email: sessionObj.email.toLowerCase().trim(),
    loginTime: new Date().toISOString()
  }

  console.log('Setting session:', session)
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch (e) {
    return null
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
  clearSavedCredentials()
}

// Applications storage helpers
export function getApplications() {
  try {
    return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) || '[]')
  } catch (e) { return [] }
}

export function saveApplications(list) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(list || []))
}

export function addApplication(app) {
  const list = getApplications()
  const next = [ ...(list||[]), app ]
  saveApplications(next)
  return app
}

export function getApplicationsForEvent(eventId) {
  return getApplications().filter(a => a.eventId === eventId)
}

export function getApplicationForStudentEvent(studentEmail, eventId) {
  return getApplications().find(a => a.eventId === eventId && a.studentEmail === studentEmail)
}

export function updateApplicationStatus(appId, status) {
  const list = getApplications()
  const i = list.findIndex(a => a.id === appId)
  if (i === -1) return false
  list[i] = { ...list[i], status, updatedAt: new Date().toISOString() }
  saveApplications(list)
  return true
}

export function deleteApplicationsForEvent(eventId) {
  const list = getApplications()
  const next = list.filter(a => a.eventId !== eventId)
  saveApplications(next)
}

// Delete an event and remove related references (applications, student event refs). Does NOT delete student records.
export function deleteEventById(eventId) {
  try {
    // Remove from public events
    const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]')
    const nextPub = publicEvents.filter(ev => ev.id !== eventId)
    localStorage.setItem('publicEvents', JSON.stringify(nextPub))

    // Remove references from studentEvents_<email>
    const users = getUsers()
    users.forEach(u => {
      try {
        const key = `studentEvents_${u.email}`
        const arr = JSON.parse(localStorage.getItem(key) || '[]')
        const filtered = arr.filter(e => e.id !== eventId)
        localStorage.setItem(key, JSON.stringify(filtered))
      } catch (e) {}
    })

    // Remove related applications
    deleteApplicationsForEvent(eventId)

    return true
  } catch (e) {
    console.error('Failed to delete event:', e)
    return false
  }
}

// Initialize sample admin if none
export function ensureDefaultAdmin() {
  const users = getUsers()
  // Clear any old format users
  const cleanUsers = users.filter(u => u.email) // Keep only users with email field
  
  // Add default admin if no admin exists
  if (!cleanUsers.find(u => u.role === 'admin')) {
    cleanUsers.push({ 
      email: 'admin@admin.com', 
      password: 'admin123',
      role: 'admin', 
      name: 'Administrator',
      createdAt: new Date().toISOString()
    })
  }
  
  // Save cleaned users list
  saveUsers(cleanUsers)
}

// small helper to generate id
export function genId() {
  return 'id_' + Math.random().toString(36).slice(2, 9)
}

// Helper functions for student data
export const getLocalData = (key, defaultValue = []) => {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultValue
  } catch (e) {
    console.error('Error reading from localStorage:', e)
    return defaultValue
  }
}

export const setLocalData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    console.error('Error writing to localStorage:', e)
    return false
  }
}

export const updateLocalData = (key, newItem) => {
  try {
    const data = getLocalData(key, [])
    let updated
    
    if (Array.isArray(data)) {
      // Handle array data (like events or achievements)
      if (newItem.id) {
        // Update existing item
        updated = data.map(item => 
          item.id === newItem.id ? { ...item, ...newItem } : item
        )
      } else {
        // Add new item
        updated = [...data, { ...newItem, id: Date.now().toString() }]
      }
    } else {
      // Handle object data (like profile)
      updated = { ...data, ...newItem }
    }

    return setLocalData(key, updated)
  } catch (e) {
    console.error('Error updating localStorage:', e)
    return false
  }
}

// Utility to reset a user's password (useful for dev/testing)
export function resetUserPassword(email, role, newPassword) {
  try {
    const users = getUsers()
    const i = users.findIndex(u => u.email.toLowerCase().trim() === String(email).toLowerCase().trim() && u.role === role)
    if (i === -1) return false
    users[i].password = newPassword
    saveUsers(users)
    return true
  } catch (e) {
    console.error('Failed to reset password:', e)
    return false
  }
}

export default {
  getUsers,
  saveUsers,
  addUser,
  findUser,
  authenticateUser,
  getAchievements,
  saveAchievements,
  addAchievement,
  updateAchievement,
  deleteAchievement,
  getAchievementsForStudent,
  setSession,
  getSession,
  clearSession,
  ensureDefaultAdmin,
  genId,
  // Applications & event helpers
  getApplications,
  saveApplications,
  addApplication,
  getApplicationsForEvent,
  getApplicationForStudentEvent,
  updateApplicationStatus,
  deleteApplicationsForEvent,
  deleteEventById,
  // Add new helper functions
  getLocalData,
  setLocalData,
  updateLocalData,
  resetUserPassword
}
