
const CACHE_NAME = "ticketmarket-v5";
const RUTA_BASE = "/EntregaFinal3/";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const respuestaHTML = await fetch(RUTA_BASE);

    if (!respuestaHTML.ok) {
      throw new Error("No se pudo guardar la pagina principal");
    }

    const html = await respuestaHTML.clone().text();
    await cache.put(RUTA_BASE, respuestaHTML);

    const archivos = [
      ...html.matchAll(/(?:src|href)="([^"]+)"/g)
    ].map((coincidencia) => coincidencia[1]);

    const recursos = new Set([
      ...archivos,
      `${RUTA_BASE}manifest.webmanifest`,
      `${RUTA_BASE}icon-192.png`,
      `${RUTA_BASE}icon-512.png`
    ]);

    for (const ruta of recursos) {
      const url = new URL(ruta, self.location.origin);

      if (url.origin !== self.location.origin) continue;

      const respuesta = await fetch(url.href);

      if (!respuesta.ok) {
        throw new Error(`No se pudo guardar: ${ruta}`);
      }

      await cache.put(url.href, respuesta.clone());

      if (ruta.endsWith(".js") || ruta.endsWith(".css")) {
        const contenido = await respuesta.text();

        const encontrados = contenido.match(
          /\/EntregaFinal3\/assets\/[A-Za-z0-9._~-]+\.(?:png|jpe?g|webp|svg|woff2?)/g
        ) || [];

        for (const archivo of encontrados) {
          const imagen = await fetch(archivo);

          if (imagen.ok) {
            await cache.put(archivo, imagen);
          }
        }
      }
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const nombres = await caches.keys();

    await Promise.all(
      nombres
        .filter((nombre) =>
          nombre.startsWith("ticketmarket-") &&
          nombre !== CACHE_NAME
        )
        .map((nombre) => caches.delete(nombre))
    );

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const respuesta = await fetch(event.request);

      if (respuesta.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(event.request, respuesta.clone());
      }

      return respuesta;
    } catch (error) {
      const cache = await caches.open(CACHE_NAME);
      const guardado = await cache.match(event.request);

      if (guardado) return guardado;

      if (event.request.mode === "navigate") {
        return await cache.match(RUTA_BASE) ||
          new Response("Pagina no disponible sin conexion.", {
            status: 503
          });
      }

      return new Response("Recurso no disponible sin conexion.", {
        status: 503
      });
    }
  })());
});

