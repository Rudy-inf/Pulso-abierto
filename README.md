# Pulso Abierto

Proyecto integrador de Programación Web — Teclab, Módulo 4.

**Autor:** Rudy Navarro.

Pulso Abierto es una aplicación frontend que permite consultar las cotizaciones de Bitcoin, Ethereum y Solana mediante la API de CoinGecko, seleccionar la moneda de cotización (USD, ARS o EUR), navegar entre el listado y el detalle de cada criptomoneda y administrar favoritos que se conservan al recargar la aplicación.

## Enlaces

- Aplicación publicada: https://pulso-abierto-delta.vercel.app/
- Repositorio: https://github.com/Rudy-inf/Pulso-abierto

## Tecnologías

- React y TypeScript: componentes, formularios y estado de interfaz.
- Vite: entorno de desarrollo, compilación y preview local.
- React Router: navegación entre listado y detalle.
- Zustand: estado global de favoritos y persistencia en Local Storage.
- CoinGecko: consulta de cotizaciones mediante HTTP.
- Vitest y Testing Library: pruebas automatizadas.
- ESLint: análisis estático del código.
- Git, GitHub y Vercel: control de versiones, alojamiento del código y despliegue.

## Instalación y ejecución

Se requiere Git, Node.js compatible con la versión de Vite del proyecto y npm.

```bash
git clone https://github.com/Rudy-inf/Pulso-abierto.git
cd Pulso-abierto
npm ci
```

Para ejecutar el proyecto en desarrollo:

```bash
npm run dev
```

Abrir la dirección que indica Vite (habitualmente `http://localhost:5173`). Escribir `todas` y presionar **Consultar** para mostrar las tres criptomonedas.

## Verificaciones y build

```bash
npm run lint
npm run test
npm run build
```

El build genera los archivos productivos en `dist/`. Para comprobarlos localmente:

```bash
npm run preview
```

Abrir la dirección indicada en la terminal (habitualmente `http://localhost:4173`). El preview local permite revisar los archivos compilados; no reemplaza la validación del sitio desplegado.

## Organización y funcionamiento

- `src/components/`: componentes reutilizables de la interfaz.
- `src/pages/`: listado y detalle de criptomonedas.
- `src/data/`: catálogo, tipos y formateo de cotizaciones.
- `src/services/cryptoService.ts`: acceso HTTP y normalización de datos.
- `src/stores/favoritesStore.ts`: administración y persistencia de favoritos.
- `src/tests/`: pruebas de integración de interfaz y del servicio HTTP.

La aplicación diferencia los estados de carga, éxito, ausencia de resultados y error, con posibilidad de reintentar las consultas. Los favoritos se guardan en Local Storage mediante Zustand; las cotizaciones se consultan nuevamente cuando corresponde.

## Refactorización de mantenibilidad

**Problema identificado:** `CryptoCard.tsx` y `DetailPage.tsx` repetían la representación visual del precio mediante un párrafo que invocaba `formatPrice()`. La función de formateo ya estaba centralizada, pero su representación JSX estaba duplicada.

**Cambio realizado:** se creó el componente reutilizable `src/components/CryptoPrice.tsx`, que recibe el precio y la moneda de cotización mediante propiedades tipadas. Ambos componentes utilizan esta representación común. Se conservó la función `formatPrice()` existente y no se modificaron las reglas de favoritos, las rutas ni el servicio HTTP como parte de esta refactorización.

**Validación:** ESLint finalizó sin errores, las nueve pruebas automatizadas aprobaron y se generó el build sin errores de compilación. Se comprobó la representación de precios en el preview local y el funcionamiento del listado y detalle en producción.

## Despliegue en Vercel

| Parámetro | Configuración |
| --- | --- |
| Repositorio | `Rudy-inf/Pulso-abierto` |
| Rama de producción | `main` |
| Framework | Vite |
| Directorio raíz | `./` |
| Comando de instalación | Automático, según el gestor detectado |
| Comando de build | `npm run build` |
| Directorio de salida | `dist` |
| Ambiente | Production |

El archivo `vercel.json` configura una reescritura hacia `index.html` para permitir el acceso directo y la recarga de las rutas de la SPA, como `/criptomonedas/bitcoin?moneda=usd`.

La configuración de despliegue utilizada no requirió introducir variables de entorno en Vercel. No deben incorporarse secretos al repositorio ni al código cliente. Los archivos `.env` locales, las dependencias (`node_modules/`) y los artefactos de compilación (`dist/`) se excluyen del control de versiones mediante `.gitignore`.

Commits de referencia: `afe6916` (preparación del proyecto para producción) y `55feb26` (configuración de rutas SPA para Vercel).

## Verificación final

**Fecha:** 13 de diciembre de 2026.

| Comprobación | Resultado |
| --- | --- |
| ESLint (`npm run lint`) | Sin errores informados |
| Pruebas (`npm run test`) | 9 de 9 aprobadas, en 2 archivos de pruebas |
| Build (`npm run build`) | Generado correctamente en 207 ms, con 206 módulos transformados |
| Preview (`npm run preview`) | Comprobado: carga de la aplicación, consulta y representación de las tres cotizaciones en el puerto 4173 |
| Despliegue en Vercel | Publicación en producción exitosa; Vercel informó 11 segundos |
| Validación funcional en producción | 7 de 7 comprobaciones manuales completadas |

Comprobaciones manuales de producción:

- [x] Carga de la aplicación pública.
- [x] Consulta de Bitcoin, Ethereum y Solana.
- [x] Navegación desde el listado al detalle.
- [x] Recarga de una ruta de detalle sin error 404.
- [x] Funcionamiento y persistencia de favoritos.
- [x] Validación del formulario.
- [x] Adaptación a pantalla móvil.

Durante las pruebas automatizadas se registró el mensaje simulado `Error: Sin conexión` en el escenario de recuperación mediante reintento. La prueba correspondiente aprobó; no constituyó un fallo de la ejecución de pruebas.
