import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <header className="nav">
      <div className="wrap">
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <span style={{fontWeight:800}}>🍕 Pizzarella</span>
          <nav className="nav" style={{display:'flex',gap:8}}>
            <NavLink to="/" className={({isActive})=> isActive?'active':''}>Home</NavLink>
            <NavLink to="/menu" className={({isActive})=> isActive?'active':''}>Menú</NavLink>
            <NavLink to="/contact" className={({isActive})=> isActive?'active':''}>Contacto</NavLink>
            {user && <NavLink to="/dashboard" className={({isActive})=> isActive?'active':''}>Dashboard</NavLink>}
          </nav>
        </div>
        <div style={{display:'flex',gap:8}}>
          {!user ? (
            <>
              <NavLink to="/login" className="btn">Login</NavLink>
              <NavLink to="/signup" className="btn">Sign Up</NavLink>
            </>
          ) : (
            <button className="btn" onClick={logout}>Logout</button>
          )}
        </div>
      </div>
    </header>
  )
}
