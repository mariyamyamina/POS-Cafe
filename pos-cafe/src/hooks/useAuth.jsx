import React, { createContext, useContext, useState } from 'react'

console.log('React = ', React)
console.log('useState = ', useState)
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {

  // Logged in user
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('pos_user')
    return storedUser ? JSON.parse(storedUser) : null
  })

  // Registered users list
  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem('pos_users')
    return storedUsers ? JSON.parse(storedUsers) : []
  })

  // REGISTER
  const register = (data) => {

    // check existing user
    const existingUser = users.find(
      (u) => u.username === data.username
    )

    if (existingUser) {
      return {
        success: false,
        message: 'Username already exists',
      }
    }

    const newUser = {
      name: data.fullName,
      username: data.username,
      password: data.password,
      role: 'Administrator',
      avatar:
        data.fullName?.slice(0, 2).toUpperCase() || 'US',
    }

    const updatedUsers = [...users, newUser]

    setUsers(updatedUsers)

    localStorage.setItem(
      'pos_users',
      JSON.stringify(updatedUsers)
    )

    return {
      success: true,
      message: 'Registration successful',
    }
  }

  // LOGIN
  const login = (credentials) => {

    const existingUser = users.find(
      (u) =>
        u.username === credentials.username &&
        u.password === credentials.password
    )

    if (!existingUser) {
      return {
        success: false,
        message: 'Invalid username or password',
      }
    }

    setUser(existingUser)

    localStorage.setItem(
      'pos_user',
      JSON.stringify(existingUser)
    )

    return {
      success: true,
      message: 'Login successful',
    }
  }

  // LOGOUT
  const logout = () => {
    setUser(null)
    localStorage.removeItem('pos_user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)

  if (!ctx) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    )
  }

  return ctx
}