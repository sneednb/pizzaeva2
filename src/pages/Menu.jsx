import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

const MOCK = [
  { id:1, name:'Margarita', category:'Clásicas', stock:12, image:'', description:'Tomate, mozzarella, albahaca' },
  { id:2, name:'Pepperoni', category:'Clásicas', stock:3, image:'', description:'Pepperoni a la piedra' },
  { id:3, name:'Hawaiana', category:'Especiales', stock:6, image:'', description:'Jamón + piña' },
]

export default function Menu(){
  const [q, setQ] = useState('')
  const [items, setItems] = useState(MOCK)
  useEffect(()=>{ /* TODO: traer desde API */ }, [])

  const filtered = useMemo(()=> items.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) || 
    p.category.toLowerCase().includes(q.toLowerCase())
  ), [items, q])

  return (
    <div className="grid">
      <div className="card" style={{gridColumn:'1/-1'}}>
        <div style={{display:'flex',gap:12}}>
          <input className="input" placeholder="Buscar por nombre o categoría..." value={q} onChange={e=>setQ(e.target.value)} />
          <select className="input" onChange={e=> setQ(e.target.value)}>
            <option value="">Todas</option>
            <option>Clásicas</option>
            <option>Especiales</option>
          </select>
        </div>
      </div>
      {filtered.map(p => <ProductCard key={p.id} p={p} onAdd={()=> alert('Añadido al carrito')} />)}
    </div>
  )
}
