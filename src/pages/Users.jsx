import { useMemo, useState } from 'react'

const SAMPLE = [
  { id:1, nombre:'Juan', email:'juan@pizzita.cl', activo:true },
  { id:2, nombre:'Rodrigo', email:'rodri@pizzita.cl', activo:false },
]

export default function Users(){
  const [list, setList] = useState(SAMPLE)
  const [q, setQ] = useState('')

  const filtered = useMemo(()=> list.filter(u => 
    u.nombre.toLowerCase().includes(q.toLowerCase()) || 
    u.email.toLowerCase().includes(q.toLowerCase())
  ), [list, q])

  function toggle(u){
    if(confirm('¿Cambiar estado?')){
      setList(prev => prev.map(x => x.id===u.id ? {...x, activo:!x.activo} : x))
    }
  }
  function remove(u){
    if(confirm('¿Eliminar usuario?')) setList(prev => prev.filter(x=>x.id!==u.id))
  }

  return (
    <div className="card">
      <h2>Gestión de Usuarios</h2>
      <input className="input" placeholder="Buscar..." value={q} onChange={e=>setQ(e.target.value)} />
      <table>
        <thead><tr><th>Nombre</th><th>Email</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          {filtered.map(u => (
            <tr key={u.id}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.activo ? 'Activo' : 'Inactivo'}</td>
              <td style={{display:'flex',gap:8}}>
                <button className="btn" onClick={()=>toggle(u)}>{u.activo?'Desactivar':'Activar'}</button>
                <button className="btn" onClick={()=>remove(u)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
