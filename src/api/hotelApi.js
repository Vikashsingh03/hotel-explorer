const BASE_URL = 'https://demohotelsapi.pythonanywhere.com'

/**
 * Fetches the full hotel list from the Demo Hotels API.
 * The API returns all records in a single response (no server-side
 * pagination), so filtering, sorting, and pagination are handled
 * client-side once the data has been fetched.
 */
export async function fetchHotels() {
  const response = await fetch(`${BASE_URL}/hotels/`)

  if (!response.ok) {
    throw new Error(`Failed to fetch hotels (status ${response.status})`)
  }

  const json = await response.json()

  if (!json || !Array.isArray(json.data)) {
    throw new Error('Unexpected response shape from hotels API')
  }

  // Normalize numeric fields (API returns price as a string).
  return json.data.map((hotel) => ({
    ...hotel,
    price: Number(hotel.price),
    rating: Number(hotel.rating),
  }))
}
