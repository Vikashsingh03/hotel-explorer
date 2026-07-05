import { formatPrice } from '../utils/format.js'

export default function HotelCard({ hotel, isFavorite, onToggleFavorite, onOpenDetail }) {
  return (
    <article className="hotel-card">
      <button
        type="button"
        className="hotel-card__media"
        onClick={() => onOpenDetail(hotel)}
        aria-label={`View details for ${hotel.name}`}
      >
        <img src={hotel.thumbnail} alt={hotel.name} loading="lazy" />
        <span className="hotel-card__rating">★ {hotel.rating.toFixed(1)}</span>
      </button>

      <button
        type="button"
        className={`hotel-card__fav ${isFavorite ? 'hotel-card__fav--active' : ''}`}
        onClick={() => onToggleFavorite(hotel.id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${hotel.name} from saved` : `Save ${hotel.name}`}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="hotel-card__body">
        <p className="hotel-card__location">{hotel.location}</p>
        <h3 className="hotel-card__name">
          <button type="button" className="hotel-card__name-btn" onClick={() => onOpenDetail(hotel)}>
            {hotel.name}
          </button>
        </h3>
        <p className="hotel-card__price">
          {formatPrice(hotel.price)} <span>/ night</span>
        </p>
      </div>
    </article>
  )
}
