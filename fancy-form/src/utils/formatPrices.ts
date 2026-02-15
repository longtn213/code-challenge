import type {PriceResponse} from "../types/price.ts";

export function getLatestPrices(data: PriceResponse[]) {
    const map = new Map<string, PriceResponse>();

    data.forEach((item) => {
        const existing = map.get(item.currency);

        if (!existing || new Date(item.date) > new Date(existing.date)) {
            map.set(item.currency, item);
        }
    });

    return Array.from(map.values());
}
