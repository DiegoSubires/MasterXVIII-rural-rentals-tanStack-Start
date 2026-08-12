# Portal de Alquiler de Casas Rurales 🏡

Aplicación web full-stack desarrollada con **TanStack Start** (React), **TanStack Router** y **Tailwind CSS** para la búsqueda, filtrado y reserva de casas rurales.

---

## 🚀 Tecnologías Utilizadas

- **Framework Full-Stack:** [TanStack Start](https://tanstack.com/start)
- **Enrutamiento:** [TanStack Router](https://tanstack.com/router) (Rutas planas basadas en archivos)
- **Estilos:** Tailwind CSS v4
- **Lenguaje:** TypeScript
- **Servidor Backend / API:** Nitro / Handlers integrados en TanStack Start

---

## 📁 Estructura del Proyecto

```text
rural-rentals-tanstack/
├── src/
│   ├── components/            # Componentes reutilizables (HouseCard, BookingForm, SearchFilter, etc.)
│   ├── data/                  # Mock data local y datos simulados de casas
│   ├── routes/                # Sistema de rutas basado en archivos (Flat Routes)
│   │   ├── api.houses.index.api.ts   # 🆕 Endpoint GET público: Listado y filtros (/api/houses/index/api)
│   │   ├── api.houses.$id.api.ts     # 🆕 Endpoint GET público: Detalle por ID (/api/houses/$id/api)
│   │   ├── __root.tsx         # Layout global, Shell de la app y Header con navegación
│   │   ├── index.tsx          # Ruta raíz con redirección automática a /houses
│   │   ├── houses.index.tsx   # Vista de catálogo y barra de búsqueda (/houses)
│   │   └── houses.$id.tsx     # Vista de detalle y formulario de reserva (/houses/:id)
│   ├── services/              # Servicio de datos unificado
│   ├── types/                 # Definiciones e interfaces de TypeScript (House, Review, etc.)
│   └── styles.css             # Estilos globales y Tailwind CSS
├── public/                    # Recursos estáticos (imágenes de casas)
└── app.config.ts / vite.config.ts # Configuración de TanStack Start / Vite
```

## 💡 Arquitectura y Endpoints Internos en TanStack Start

### Endpoints Públicos Requeridos (/api/houses y /api/houses/:id):

Se han implementado handlers nativos en archivos (api.houses.index.api.ts y api.houses.$id.api.ts).

Estos endpoints devuelven respuestas HTTP JSON puras y son totalmente consumibles desde clientes externos, Postman o el navegador.

### Navegación SPA y Estrategia de Carga:

Para garantizar una navegación interna fluida e instantánea en el cliente (evitando bloqueos por peticiones HTTP relativas en entorno de desarrollo local con Vite/Nitro), los loaders de TanStack Router y los componentes consumen directamente la capa de datos de servicio.

Esto desacopla la renderización en el servidor (SSR) y las transiciones SPA instantáneas en el cliente, manteniendo al mismo tiempo los endpoints API disponibles y funcionales para evaluación externa.

## 🚀 Ejecución en Local

### Instalar dependencias:

```Bash
npm install
```

### Generar el árbol de rutas y levantar el servidor:

```Bash
npx tsr generate
npm run dev
```

### Endpoints de prueba (Servidor activo en http://localhost:3000):

Listado completo (API): http://localhost:3000/api/houses/index/api

Detalle por ID (API): http://localhost:3000/api/houses/2/api
