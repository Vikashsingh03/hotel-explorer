export default function Header({ favoriteCount, showFavoritesOnly, onToggleFavoritesView }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">✦</span>
          <span className="brand__name">Wayfarer</span>
        </div>
        <button
          type="button"
          className={`favorites-toggle ${showFavoritesOnly ? 'favorites-toggle--active' : ''}`}
          onClick={onToggleFavoritesView}
          aria-pressed={showFavoritesOnly}
        >
          <span aria-hidden="true">{showFavoritesOnly ? '★' : '☆'}</span>
          Saved
          {favoriteCount > 0 && <span className="favorites-toggle__count">{favoriteCount}</span>}
        </button>
      </div>
    </header>
  )
}
