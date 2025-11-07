import { createContext, useContext, useState, useEffect } from 'react'

const AuthCtx = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const raw = localStorage.getItem('pizzita_user')
    if(raw) setUser(JSON.parse(raw))
  }, [])

  const login = (email) => {
    const u = { email }
    setUser(u)
    localStorage.setItem('pizzita_user', JSON.stringify(u))
  }
  const logout = () => {
    setUser(null)
    localStorage.removeItem('pizzita_user')
  }

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>
}

export const useAuth = () => useContext(AuthCtx)
