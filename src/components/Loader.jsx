export default function Loader({ label = 'Loading hotels…' }) {
  return (
    <div className="loader" role="status">
      <div className="loader__spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}
