import { useMemo, useRef, useState } from 'react'
import AlertStock from '../components/AlertStock.jsx'

let seq = 4
const SAMPLE = [
  { id:1, nombre:'Margarita', categoria:'Clásicas', stock:12 },
  { id:2, nombre:'Pepperoni', categoria:'Clásicas', stock:3 },
  { id:3, nombre:'Hawaiana', categoria:'Especiales', stock:6 }
]

export default function Products(){
  const [list, setList] = useState(SAMPLE)
  const [q, setQ] = useState('')
  const refNombre = useRef(); const refCat = useRef(); const refStock = useRef()

  const filtered = useMemo(()=> list.filter(p => 
    p.nombre.toLowerCase().includes(q.toLowerCase()) || 
    p.categoria.toLowerCase().includes(q.toLowerCase())
  ), [list, q])

  function add(e){
    e.preventDefault()
    const nombre = refNombre.current.value.trim()
    const categoria = refCat.current.value.trim()
    const stock = parseInt(refStock.current.value||'0',10)
    if(!nombre) return alert('Nombre requerido')
    if(stock<0) return alert('Stock inválido')
    setList(prev => [...prev, { id:seq++, nombre, categoria, stock }])
    e.target.reset()
  }

  function remove(p){
    if(confirm('¿Eliminar producto?')) setList(prev => prev.filter(x=>x.id!==p.id))
  }

  function toggleStock(p){
    const val = prompt('Nuevo stock para '+p.nombre, String(p.stock))
    if(val===null) return
    const n = parseInt(val,10); if(Number.isNaN(n) || n<0) return alert('Valor inválido')
    setList(prev => prev.map(x=> x.id===p.id ? {...x, stock:n} : x))
  }

  return (
    <div className="grid">
      <div className="card" style={{gridColumn:'1/-1'}}>
        <h2>Gestión de Productos</h2>
        <input className="input" placeholder="Buscar por nombre o categoría..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="card">
        <h3>Nuevo producto</h3>
        <form onSubmit={add} className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <input ref={refNombre} className="input" placeholder="Nombre" required/>
          <input ref={refCat} className="input" placeholder="Categoría" required/>
          <input ref={refStock} className="input" placeholder="Stock (número)" type="number" min="0" required/>
          <button className="btn primary" type="submit">Guardar</button>
        </form>
      </div>

      <div className="card" style={{gridColumn:'span 2'}}>
        <h3>Listado</h3>
        <table>
          <thead><tr><th>Nombre</th><th>Categoría</th><th>Stock</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.categoria}</td>
                <td><AlertStock stock={p.stock}/></td>
                <td style={{display:'flex',gap:8}}>
                  <button className="btn" onClick={()=>toggleStock(p)}>Editar</button>
                  <button className="btn" onClick={()=>remove(p)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
