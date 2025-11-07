export default function AlertStock({ stock }){
  const low = stock < 5
  return (
    <span className={`badge ${low? 'low' : 'ok'}`} title={low? 'Stock crítico' : 'Stock adecuado'}>
      {low ? '⚠️' : '✔️'} Stock: {stock}
    </span>
  )
}
