export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <p className="empty-state__icon" aria-hidden="true">
        ⛺
      </p>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && onAction && (
        <button type="button" className="clear-btn" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
