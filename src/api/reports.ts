import axios from 'utils/axios';

// const productUrl = import.meta.env.VITE_APP_API_PRODUCT_URL;
// const reportUrl = import.meta.env.VITE_APP_REPORT_URL;
const cartUrl = import.meta.env.VITE_APP_API_CART_URL;

export async function getStockProductList() {
    try {
        const response = await axios.get(`${cartUrl}stockproductreport`);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getCategoryProductList() {
    try {
        const response = await axios.get(`${cartUrl}categorywiseproductreport`);
        return response.data;
    } catch (error) {
        return error;
    }
}
