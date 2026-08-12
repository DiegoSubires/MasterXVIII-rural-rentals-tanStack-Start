import { createFileRoute } from '@tanstack/react-router'
import { houses } from '@/data/houses'

export const Route = createFileRoute('/api/houses/index/api')({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        const url = new URL(request.url)
        const query = url.searchParams.get('q')?.toLowerCase()
        const location = url.searchParams.get('location')?.toLowerCase()

        let filteredHouses = [...houses]

        if (query) {
          filteredHouses = filteredHouses.filter((h) =>
            h.name.toLowerCase().includes(query),
          )
        }

        if (location) {
          filteredHouses = filteredHouses.filter((h) =>
            h.city.toLowerCase().includes(location),
          )
        }

        return Response.json(filteredHouses)
      },
    },
  },
})
