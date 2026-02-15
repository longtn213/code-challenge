import { useEffect, useState } from "react";
import type {PriceResponse} from "../types/price.ts";
import {getLatestPrices} from "../utils/formatPrices.ts";
import { fetchPrices } from "../services/priceService";

export function usePrices() {
    const [tokens, setTokens] = useState<PriceResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchPrices()
            .then((data) => {
                setTokens(getLatestPrices(data));
            })
            .catch(() => {
                setError("Failed to load prices");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return { tokens, loading, error };
}
