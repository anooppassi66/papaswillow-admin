// currencyUtils.js

// Function to format currency amount to Philippine pesos
export const formatCurrency = (value: number | bigint) => {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        minimumFractionDigits: 2
    }).format(value);
};
