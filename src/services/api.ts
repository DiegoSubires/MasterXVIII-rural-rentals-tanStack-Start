/*
import { houses } from '@/data/houses'
import type { House } from '@/types/house'

export const houseService = {
  async getHouses(query?: string, location?: string): Promise<House[]> {
    // Si la llamada ocurre en el servidor (SSR), leemos directamente del JSON/data
    if (typeof window === 'undefined') {
      let filtered = [...houses]
      if (query)
        filtered = filtered.filter((h) =>
          h.name.toLowerCase().includes(query.toLowerCase()),
        )
      if (location)
        filtered = filtered.filter((h) =>
          h.city.toLowerCase().includes(location.toLowerCase()),
        )
      return filtered
    }

    // Si la llamada ocurre en el cliente, llamamos a la API REST pública
    const url = new URL('/api/houses', window.location.origin)
    if (query) url.searchParams.append('q', query)
    if (location) url.searchParams.append('location', location)

    const response = await fetch(url.toString())
    if (!response.ok) return []
    return response.json()
  },

  async getHouseById(id: string): Promise<House | null> {
    if (typeof window === 'undefined') {
      return houses.find((h) => h.id === id) || null
    }

    const response = await fetch(`/api/houses/${id}`)
    if (!response.ok) return null
    return response.json()
  },
}*/

import { houses } from '@/data/houses'
import type { House } from '@/types/house'

export const houseService = {
  async getHouses(query?: string, location?: string): Promise<House[]> {
    // Filtrado inmediato en memoria (Funciona instantáneo en cliente y servidor)
    let filteredHouses = [...houses]

    if (query) {
      const q = query.toLowerCase()
      filteredHouses = filteredHouses.filter((h) =>
        h.name.toLowerCase().includes(q),
      )
    }

    if (location) {
      const loc = location.toLowerCase()
      filteredHouses = filteredHouses.filter((h) =>
        h.city.toLowerCase().includes(loc),
      )
    }

    return filteredHouses
  },

  async getHouseById(id: string): Promise<House | null> {
    const house = houses.find((h) => h.id === id)
    return house || null
  },
}
