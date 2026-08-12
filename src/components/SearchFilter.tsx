import { useNavigate, useSearch } from '@tanstack/react-router'
import { useDebouncedCallback } from 'use-debounce'

interface SearchParams {
  query?: string
  location?: string
}

export default function SearchFilter() {
  const navigate = useNavigate()

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  const search = useSearch({ strict: false }) as SearchParams

  const handleSearch = useDebouncedCallback(
    (term: string, key: 'query' | 'location') => {
      navigate({
        to: '.',
        search: (prev: Record<string, unknown>) => {
          const next = { ...prev }
          if (term.trim()) {
            next[key] = term
          } else {
            delete next[key]
          }
          return next
        },
        replace: true,
      } as Parameters<typeof navigate>[0])
    },
    300,
  )

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Filtro por Nombre */}
      <div className="flex-1">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          defaultValue={search.query ?? ''}
          onChange={(e) => handleSearch(e.target.value, 'query')}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Filtro por Ubicación */}
      <div className="flex-1">
        <input
          type="text"
          placeholder="Buscar por ubicación..."
          defaultValue={search.location ?? ''}
          onChange={(e) => handleSearch(e.target.value, 'location')}
          className="w-full p-2 border rounded"
        />
      </div>
    </div>
  )
}
