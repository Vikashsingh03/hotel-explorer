export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function ratingLabel(rating) {
  if (rating >= 4.5) return 'Exceptional'
  if (rating >= 4) return 'Excellent'
  if (rating >= 3.5) return 'Very good'
  if (rating >= 3) return 'Good'
  if (rating >= 2) return 'Fair'
  return 'Basic'
}
