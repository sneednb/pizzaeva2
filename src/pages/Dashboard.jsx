import { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  const stats = {
    productos: 12,
    usuarios: 5,
    bajos: 2
  }

  const data = useMemo(()=> [
    { name:'Inventario', value: stats.productos },
    { name:'Usuarios', value: stats.usuarios },
    { name:'Stock bajo', value: stats.bajos },
  ], [stats])

  return (
    <div className="grid">
      <div className="card">
        <h2>Estadísticas</h2>
        <div style={{height:260}}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie dataKey="value" data={data} outerRadius={100} label>
                {data.map((entry, index) => <Cell key={`c-${index}`} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3>Accesos rápidos</h3>
        <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
          <Link className="btn" to="/gestion/productos">Gestión de Productos</Link>
          <Link className="btn" to="/gestion/usuarios">Gestión de Usuarios</Link>
          <Link className="btn" to="/menu">Ver Menú</Link>
        </div>
      </div>
    </div>
  )
}
