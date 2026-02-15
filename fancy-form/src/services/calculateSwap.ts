export function calculateSwap(
    amount: number,
    fromPrice: number,
    toPrice: number
) {
    return amount * (fromPrice / toPrice);
}