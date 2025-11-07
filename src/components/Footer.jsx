export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid var(--border)',marginTop:32}}>
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
        <small style={{color:'var(--muted)'}}>© 2025 Pizzarella</small>
        <small style={{color:'var(--muted)'}}>Hecho por Rodrigo y Juan</small>
      </div>
    </footer>
  )
}
