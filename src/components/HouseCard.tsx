import { Link } from '@tanstack/react-router'
import type { House } from '../types/house'
import { Image } from '@unpic/react'

interface HouseCardProps {
  house: House
  priority?: boolean
}

export default function HouseCard({ house, priority }: HouseCardProps) {
  return (
    <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/80 overflow-hidden flex flex-col h-full">
      <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
        <Image
          src={house.image}
          alt={house.name}
          layout="fullWidth"
          loading={priority ? 'eager' : 'lazy'}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-800 shadow-sm border border-emerald-100">
          {house.price}€{' '}
          <span className="font-normal text-slate-500">/ noche</span>
        </div>
      </div>

      <div className="p-5 flex flex-col grow justify-between">
        <div>
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block mb-1">
            📍 {house.city}, {house.country}
          </span>
          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1 hover:text-emerald-600 transition-colors">
            {house.name}
          </h3>

          <p className="text-slate-600 text-sm line-clamp-2 hover:line-clamp-none cursor-pointer transition-all duration-300 mb-4 leading-relaxed">
            {house.description}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600 border-t border-slate-100 pt-3 mb-4 flex-wrap">
            <span>🛏️ {house.bedrooms} dorm.</span>
            <span>🛋️ {house.beds} camas</span>
            <span>🚿 {house.bathrooms} baños</span>
          </div>

          <Link
            to="/houses/$id"
            params={{ id: String(house.id) }}
            className="block w-full text-center bg-slate-900 hover:bg-emerald-600 text-white font-medium py-2.5 rounded-xl transition-colors duration-200 text-sm shadow-sm"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </article>
  )
}
