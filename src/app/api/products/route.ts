import { NextResponse } from 'next/server';

/**
 * Endpoint desactivado.
 *
 * Antes disparaba 5 solicitudes simultáneas y sin caché (revalidate: 0) a WooCommerce
 * por cada llamada pública y sin autenticación. No existen consumidores internos en el
 * repositorio: el catálogo se obtiene desde src/lib/woocommerce.ts con caché.
 *
 * Responde 410 sin contactar a WooCommerce. Para revertir: restaurar la versión
 * anterior con `git checkout main -- src/app/api/products/route.ts`.
 */
export async function GET() {
  return NextResponse.json(
    { error: "Endpoint desactivado" },
    { status: 410, headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" } }
  );
}
