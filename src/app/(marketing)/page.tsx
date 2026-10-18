import React from "react";
import HomeClient from "@/components/layout/HomeClient";
import { fetchWooCommerceProducts } from "@/lib/woocommerce";
import { CYBER_CAMPAIGN_CONFIG, isCyberCampaignVisible } from "@/lib/campaigns/cyber";
import { writeLog } from "@/lib/logger";
import { Product } from "@/types/woocommerce";

// 🚀 ISR: Fallback de seguridad de 1 hora (3600s), revalidado bajo demanda por webhook de WooCommerce
export const revalidate = 3600;

export default async function Page() {
    let products: Product[] = [];
    let cyberProducts: Product[] = [];
    writeLog("[RENDER] Homepage Server Side render initiated.");
    
    try {
        const isVisible = isCyberCampaignVisible();
        const fetchedProducts = await fetchWooCommerceProducts();

        if (fetchedProducts && fetchedProducts.length > 0) {
            products = fetchedProducts;
            writeLog(`[RENDER] Homepage successfully loaded ${products.length} live products.`);

            // Si la campaña Cyber estuviera activa y visible, se filtra en memoria
            // a partir del catálogo ya descargado, sin emitir una segunda consulta de red.
            if (isVisible) {
                cyberProducts = products
                    .filter((p) =>
                        p.categories?.some(
                            (c) =>
                                c.slug.toLowerCase() === CYBER_CAMPAIGN_CONFIG.categorySlug.toLowerCase() ||
                                c.id === CYBER_CAMPAIGN_CONFIG.categoryId
                        )
                    )
                    .slice(0, 16);
                writeLog(`[RENDER] Homepage filtered ${cyberProducts.length} cyber products in-memory.`);
            }
        } else {
            products = [];
            writeLog("[RENDER] Homepage loaded empty product list due to empty WooCommerce request.");
        }
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : String(error);
        writeLog(`[RENDER ERROR] Homepage products fetch crashed: ${msg}`, error);
        console.error("Error fetching homepage products:", error);
        products = [];
        cyberProducts = [];
    }

    return (
        <HomeClient products={products} cyberProducts={cyberProducts} />
    );
}

