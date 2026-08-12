import { createFileRoute } from '@tanstack/react-router'
import { houses } from '@/data/houses'

export const Route = createFileRoute('/api/houses/$id/api')({
  server: {
    handlers: {
      GET: async ({ params }: { params: { id: string } }) => {
        const house = houses.find((h) => h.id === params.id)

        if (!house) {
          return Response.json({ error: 'House not found' }, { status: 404 })
        }

        return Response.json(house)
      },
    },
  },
})
