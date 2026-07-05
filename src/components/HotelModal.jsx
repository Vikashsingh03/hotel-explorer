import { useEffect, useState } from 'react'
import { formatPrice, ratingLabel } from '../utils/format.js'

export default function HotelModal({ hotel, isFavorite, onToggleFavorite, onClose }) {
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    setActivePhoto(0)
  }, [hotel])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!hotel) return null

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail]

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={hotel.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal__gallery">
          <img src={photos[activePhoto]} alt={`${hotel.name} photo ${activePhoto + 1}`} className="modal__hero-img" />
          <div className="modal__thumbs">
            {photos.slice(0, 8).map((photo, idx) => (
              <button
                key={photo + idx}
                type="button"
                className={`modal__thumb ${idx === activePhoto ? 'modal__thumb--active' : ''}`}
                onClick={() => setActivePhoto(idx)}
                aria-label={`Show photo ${idx + 1}`}
              >
                <img src={photo} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="modal__content">
          <div className="modal__header">
            <div>
              <p className="modal__location">{hotel.location}</p>
              <h2 className="modal__title">{hotel.name}</h2>
            </div>
            <button
              type="button"
              className={`hotel-card__fav ${isFavorite ? 'hotel-card__fav--active' : ''}`}
              onClick={() => onToggleFavorite(hotel.id)}
              aria-pressed={isFavorite}
            >
              {isFavorite ? '★ Saved' : '☆ Save'}
            </button>
          </div>

          <div className="modal__meta">
            <span className="modal__rating">
              ★ {hotel.rating.toFixed(1)} <span>· {ratingLabel(hotel.rating)}</span>
            </span>
            <span className="modal__price">
              {formatPrice(hotel.price)} <span>/ night</span>
            </span>
          </div>

          <p className="modal__description">{hotel.description}</p>
        </div>
      </div>
    </div>
  )
}
