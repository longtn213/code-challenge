import type {PriceResponse} from "../types/price.ts";

export async function fetchPrices(): Promise<PriceResponse[]> {
    const res = await fetch(
        "https://interview.switcheo.com/prices.json"
    );

    if (!res.ok) {
        throw new Error("Failed to fetch prices");
    }

    return res.json();
}
