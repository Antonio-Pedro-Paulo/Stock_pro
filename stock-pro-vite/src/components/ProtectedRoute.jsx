import * as React from 'react'
import { Navigate } from 'react-router-dom'
import useAuthStore from '../store/auth.js'

export default function ProtectedRoute({ children }) {
  const isAuthed = useAuthStore(s => !!s.token)
  if (!isAuthed) return <Navigate to="/login" replace />
  return children
}
