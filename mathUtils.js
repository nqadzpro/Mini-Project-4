export function formatCurrency(amount, currency = "VND") {
    return `${amount.toLocaleString("vi-VN")} ${currency}`;
}
export function calculateSeatPrice(seatType, basePrice = 80000) {
    switch(seatType) {
        case 0:
            return basePrice;
        case 2:
            return basePrice*1.5;
        case 3:
            return basePrice*2;
        default:
            return 0;
    }
}
export function calculateRevenue(
    revenues = []
) {
    return revenues.reduce((sum, revenue) => 
        sum + revenue, 0);
}