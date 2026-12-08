
export default function Alert({ type = 'success', Children}) {
  return (
    <p className={`alert alert-${type}`}> {Children} </p>
  )
}
