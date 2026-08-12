import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { houseService } from '@/services/api'
import HouseCard from '@/components/HouseCard'

export const Route = createFileRoute('/houses/')({
  loader: async () => {
    const initialHouses = await houseService.getHouses()
    return { initialHouses }
  },
  component: HousesComponent,
})

function HousesComponent() {
  const { initialHouses } = Route.useLoaderData()
  const [nameFilter, setNameFilter] = useState('')
  const [cityFilter, setCityFilter] = useState('')

  const filteredHouses = initialHouses.filter((house) => {
    const matchName = house.name
      .toLowerCase()
      .includes(nameFilter.toLowerCase())
    const matchCity = house.city
      .toLowerCase()
      .includes(cityFilter.toLowerCase())
    return matchName && matchCity
  })

  return (
    <div className="max-w-6xl mx-auto py-2">
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-800 shadow-sm"
          />
        </div>
        <div className="flex-1">
          <input
            type="text"
            placeholder="Ubicación (ej. Málaga, Granada...)"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-800 shadow-sm"
          />
        </div>
      </div>

      {filteredHouses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHouses.map((house, index) => (
            <HouseCard key={house.id} house={house} priority={index < 3} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-500 text-lg">
            No se encontraron casas rurales que coincidan con los filtros.
          </p>
        </div>
      )}
    </div>
  )
}
