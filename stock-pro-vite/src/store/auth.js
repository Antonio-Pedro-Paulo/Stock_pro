import { create } from 'zustand'

const persisted = JSON.parse(localStorage.getItem('auth') || 'null')

const useAuthStore = create((set, get) => ({
  user: persisted?.user || null,
  token: persisted?.token || null,
  themeMode: persisted?.themeMode || 'light',
  login: async (email, password) => {
    // Mock auth — in real app call API here
    if ((email === 'admin@demo.com' && password === 'admin123') || password.length >= 6) {
      const token = 'mock-' + Math.random().toString(36).slice(2)
      const user = { email }
      set({ user, token })
      localStorage.setItem('auth', JSON.stringify({ ...get(), user, token }))
      return { ok: true }
    }
    return { ok: false, error: 'Credenciais inválidas' }
  },
  logout: () => {
    set({ user: null, token: null })
    localStorage.setItem('auth', JSON.stringify({ ...get(), user:null, token:null }))
    location.href = '/login'
  },
  toggleTheme: () => {
    const next = get().themeMode === 'light' ? 'dark' : 'light'
    set({ themeMode: next })
    localStorage.setItem('auth', JSON.stringify({ ...get(), themeMode: next }))
  }
}))

export default useAuthStore
