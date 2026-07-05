import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'wayfarer:favorites'

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...favoriteIds]))
    } catch {
      // Ignore storage errors (e.g. private browsing mode).
    }
  }, [favoriteIds])

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const isFavorite = useCallback((id) => favoriteIds.has(id), [favoriteIds])

  return { favoriteIds, toggleFavorite, isFavorite }
}
