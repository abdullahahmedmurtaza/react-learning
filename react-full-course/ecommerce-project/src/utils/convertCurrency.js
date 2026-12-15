export function convertCurrency(priceCents){
    return priceCents >= 0? `$${(priceCents/100).toFixed(2)}` : `-$${(Math.abs(priceCents/100)).toFixed(2)}`;
}