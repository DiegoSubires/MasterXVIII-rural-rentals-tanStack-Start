import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Image } from '@unpic/react'
import { houseService } from '@/services/api'
import BookingForm from '@/components/BookingForm'
import type { Review } from '@/types/house'

export const Route = createFileRoute('/houses/$id')({
  loader: async ({ params }) => {
    const house = await houseService.getHouseById(params.id)
    if (!house) {
      throw notFound()
    }
    return { house }
  },
  notFoundComponent: () => (
    <div className="max-w-5xl mx-auto p-8 text-center">
      <h2 className="text-2xl font-bold text-slate-800">
        Casa rural no encontrada
      </h2>
      <Link
        to="/houses"
        className="inline-block mt-4 text-emerald-600 hover:underline font-medium"
      >
        ← Volver al listado
      </Link>
    </div>
  ),
  component: HouseDetailComponent,
})

function HouseDetailComponent() {
  const { house } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-slate-50 py-4 px-2 sm:px-4 lg:px-6">
      <div className="max-w-5xl mx-auto">
        <article className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 mb-6 border-b border-slate-100">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {house.name}
            </h1>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 whitespace-nowrap bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100">
              {house.price}€{' '}
              <span className="text-base font-normal text-slate-500">
                / noche
              </span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
            <div className="relative w-full h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-100">
              {/* Imagen principal optimizada con Unpic */}
              <Image
                src={house.image}
                alt={house.name}
                layout="fullWidth"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">
                  Descripción
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {house.description}
                </p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-1">
                  Dirección
                </h2>
                <p className="text-slate-600 text-sm font-medium">
                  📍 {house.address}, {house.city}, {house.country}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <p className="text-sm text-slate-700">
                  <strong className="text-slate-900">Habitaciones:</strong>{' '}
                  {house.bedrooms}
                </p>
                <p className="text-sm text-slate-700">
                  <strong className="text-slate-900">Camas:</strong>{' '}
                  {house.beds}
                </p>
                <p className="text-sm text-slate-700">
                  <strong className="text-slate-900">Baños:</strong>{' '}
                  {house.bathrooms}
                </p>
              </div>

              {house.amenities.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Servicios incluidos
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {house.amenities.map((item: string, index: number) => (
                      <span
                        key={index}
                        className="text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-100/80 px-2.5 py-1 rounded-lg"
                      >
                        ✨ {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {house.reviews.length > 0 && (
            <section className="pt-6 border-t border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Opiniones de huéspedes ({house.reviews.length})
              </h2>
              <div className="space-y-3">
                {house.reviews.map((review: Review) => (
                  <div
                    key={review.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100/80"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 text-sm">
                        {review.author}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">
                          {review.date}
                        </span>
                        <span className="text-amber-500 text-xs font-semibold">
                          {'★'.repeat(review.rating)}
                          {'☆'.repeat(5 - review.rating)}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-600 text-xs leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        <section className="pt-6">
          <div className="rounded-2xl bg-gray-50 p-6 shadow-lg ring-1 ring-gray-900/5">
            <BookingForm house={house} />
          </div>
        </section>
      </div>
    </div>
  )
}
