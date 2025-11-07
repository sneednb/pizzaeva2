import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const { login } = useAuth()
  const [email, setEmail] = useState('admin@pizzita.cl')
  const [pass, setPass] = useState('1234')
  const nav = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    // En esta base no hay JWT; se simula login local
    if(email && pass){
      login(email)
      nav('/dashboard')
    }
  }

  return (
    <div className="card" style={{maxWidth:420, margin:'0 auto'}}>
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="grid" style={{gridTemplateColumns:'1fr'}}>
        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required/>
        <input className="input" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Contraseña" required/>
        <button className="btn primary" type="submit">Ingresar</button>
      </form>
    </div>
  )
}
