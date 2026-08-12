import { useState } from 'react'
import type { House } from '../types/house'

interface BookingFormProps {
  house: House
}

export default function BookingForm({ house }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [isBooked, setIsBooked] = useState(false)

  const calculateNights = (): number => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffTime = end.getTime() - start.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  const nights = calculateNights()
  const totalPrice = nights * house.price

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (nights <= 0) return
    setIsBooked(true)
  }

  if (isBooked) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center shadow-sm">
        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
          ✓
        </div>
        <h3 className="text-xl font-bold text-emerald-900 mb-2">
          ¡Reserva Confirmada! 🎉
        </h3>
        <p className="text-emerald-800 text-sm mb-4 leading-relaxed">
          Has reservado <strong>{house.name}</strong> del{' '}
          <span className="font-semibold">{checkIn}</span> al{' '}
          <span className="font-semibold">{checkOut}</span> ({nights}{' '}
          {nights === 1 ? 'noche' : 'noches'}).
        </p>
        <div className="bg-white/80 rounded-xl p-3 border border-emerald-100 max-w-xs mx-auto mb-4 text-xs text-emerald-900">
          Total pagado: <strong className="text-sm">{totalPrice}€</strong> para{' '}
          {guests} {guests === 1 ? 'huésped' : 'huéspedes'}.
        </div>
        <button
          onClick={() => {
            setIsBooked(false)
            setCheckIn('')
            setCheckOut('')
          }}
          className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 transition-colors"
        >
          Hacer otra reserva
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
        <h3 className="text-xl font-bold text-slate-900">Reservar estancia</h3>
        <div className="text-right">
          <span className="text-2xl font-bold text-emerald-600">
            {house.price}€
          </span>
          <span className="text-xs text-slate-500 font-normal"> / noche</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="check-in"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Entrada (Check-in)
          </label>
          <input
            id="check-in"
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="check-out"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Salida (Check-out)
          </label>
          <input
            id="check-out"
            type="date"
            required
            min={checkIn || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="guests"
          className="block text-xs font-semibold text-slate-600 mb-1"
        >
          Huéspedes
        </label>
        <select
          id="guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? 'huésped' : 'huéspedes'}
            </option>
          ))}
        </select>
      </div>

      {nights > 0 && (
        <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm space-y-2">
          <div className="flex justify-between text-slate-600">
            <span>
              {house.price}€ x {nights} {nights === 1 ? 'noche' : 'noches'}
            </span>
            <span>{totalPrice}€</span>
          </div>
          <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-2 text-base">
            <span>Total</span>
            <span>{totalPrice}€</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={nights <= 0 && Boolean(checkIn && checkOut)}
        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl transition-colors shadow-sm text-sm"
      >
        {nights > 0
          ? `Confirmar Reserva (${totalPrice}€)`
          : 'Selecciona fechas'}
      </button>
    </form>
  )
}
