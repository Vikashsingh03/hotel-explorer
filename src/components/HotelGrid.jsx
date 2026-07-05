import HotelCard from './HotelCard.jsx'

export default function HotelGrid({ hotels, isFavorite, onToggleFavorite, onOpenDetail }) {
  return (
    <div className="hotel-grid">
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          isFavorite={isFavorite(hotel.id)}
          onToggleFavorite={onToggleFavorite}
          onOpenDetail={onOpenDetail}
        />
      ))}
    </div>
  )
}
