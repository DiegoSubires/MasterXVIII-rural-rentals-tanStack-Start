import {
  createRootRoute,
  Link,
  Outlet,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Alquiler Casas Rurales' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  notFoundComponent: () => (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold text-red-600">Página no encontrada</h2>
      <p className="mt-2 text-gray-600">
        La ruta a la que intentas acceder no existe.
      </p>
    </div>
  ),
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <header className="p-4 bg-emerald-700 text-white font-bold flex items-center justify-between shadow-md">
          <span className="text-xl tracking-tight">
            Portal de Alquiler de Casas Rurales
          </span>

          <nav>
            <Link
              to="/houses"
              className="text-white! hover:text-emerald-100! text-sm font-bold bg-emerald-800/80 px-3.5 py-1.5 rounded-xl border border-emerald-400/30 transition-all block"
            >
              Listado de Casas
            </Link>
          </nav>
        </header>

        {/* Contenido principal */}
        <main className="container mx-auto p-4">
          <Outlet />
        </main>

        <Scripts />
      </body>
    </html>
  )
}
