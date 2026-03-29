import axios from 'utils/axios';
const productUrl = import.meta.env.VITE_APP_API_PRODUCT_URL;
// import { Products, ProductsFilter } from 'types/e-commerce';
const reportUrl = import.meta.env.VITE_APP_REPORT_URL;
const cartUrl = import.meta.env.VITE_APP_API_CART_URL;

// ⬇️ this is the loader for the detail route
export async function getPageList({ module, page, perPage }: { module: string; page: number; perPage: number }) {
    try {
        //https://wr3tz22xbreq5dbabiwd2iqtyq0hbwqe.lambda-url.ap-southeast-1.on.aws/usertransactions
        const response = await axios.get(`auth/${module}/list?page=${page}&per_page=${perPage}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}

// Cart Loader for cart service
export async function getOrdersList({ module, page, perPage }: { module: string; page: number; perPage: number }) {
    try {
        //https://wr3tz22xbreq5dbabiwd2iqtyq0hbwqe.lambda-url.ap-southeast-1.on.aws/usertransactions
        const response = await axios.get(`${cartUrl}${module}/list?page=${page}&per_page=${perPage}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}
export async function getOrdersData({ module }: { module: string }) {
    try {
        const response = await axios.get(`${cartUrl}/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function fetchOrder({ module, id }: { module: string; id: number }) {
    try {
        const response = await axios.get(`${cartUrl}/${module}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function updateOrder({ module, orderData }: { module: string; orderData: any }) {
    try {
        const response = await axios.post(`${cartUrl}${module}/update`, orderData); // Use POST for update
        return response.data;
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
}
export async function getPageEdit({ module, id }: { module: string; id: any }) {
    try {
        const response = await axios.get(`auth/${module}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getListData({ module }: { module: string }) {
    try {
        const response = await axios.get(`auth/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getPageDelete({ module, id }: { module: string; id: any }) {
    try {
        let url = `auth/${module}/delete`;

        const response = await axios.post(url, id);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getProfileData() {
    try {
        let url = `auth/me`;

        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getPageAdd({ module, values }: { module: string; values: any }) {
    try {
        let url = `auth/${module}/add`;
        if (values.id !== undefined && values.id !== '') {
            url = `auth/${module}/update`;
        }

        const response = await axios.post(url, values);
        return response.data;
    } catch (error) {
        return error;
    }
}

// Banner Service-calls
export async function getBannerList({ module, page, perPage }: { module: string; page: number; perPage: number }) {
    try {
        //https://wr3tz22xbreq5dbabiwd2iqtyq0hbwqe.lambda-url.ap-southeast-1.on.aws/usertransactions
        const response = await axios.get(`auth/${module}/list?page=${page}&per_page=${perPage}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}
export async function getBannerAdd({ module, values, id }: { module: string; values: any; id: any }) {
    try {
        let url = `auth/${module}/add`;
        if (id !== undefined && id !== '' && id !== 0) {
            url = `auth/${module}/update`;
        }

        const response = await axios.post(url, values);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getBannerEdit({ module, id }: { module: string; id: number }) {
    try {
        const response = await axios.get(`auth/${module}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getBannerListData({ parent_module, module }: { parent_module: string; module: string }) {
    try {
        const response = await axios.get(`${parent_module}/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}

// Locations Service-calls
export async function getLocationsList({
    parent_module,
    module,
    page,
    perPage
}: {
    parent_module: string;
    module: string;
    page: number;
    perPage: number;
}) {
    try {
        const response = await axios.get(`${parent_module}/${module}/list?page=${page}&per_page=${perPage}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}
export async function getLocationAdd({ parent_module, module, values }: { parent_module: string; module: string; values: any }) {
    try {
        let url = `${parent_module}/${module}/add`;
        if (values.id !== undefined && values.id !== '') {
            url = `${parent_module}/${module}/update`;
        }

        const response = await axios.post(url, values);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getLocationsEdit({ parent_module, module, id }: { parent_module: string; module: string; id: number }) {
    try {
        const response = await axios.get(`${parent_module}/${module}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getLocationsListData({ parent_module, module }: { parent_module: string; module: string }) {
    try {
        const response = await axios.get(`${parent_module}/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
// http://localhost:8020/api/v1/adminproduct/stock/addinventory

// Product service-call

export async function getProductsAddInventory({ module, values }: { module: string; values: any }) {
    try {
        let url = `adminproduct/${module}/addinventory`;
        if (values.id !== undefined && values.id !== '') {
            url = `adminproduct/${module}/update`;
        }

        const response = await axios.post(productUrl + url, values);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getProductsAdd({ module, values }: { module: string; values: any }) {
    try {
        let url = `adminproduct/${module}/add`;
        if (values.id !== undefined && values.id !== '') {
            url = `adminproduct/${module}/update`;
        }

        const response = await axios.post(productUrl + url, values);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getProductEdit({ module, id }: { module: string; id: any }) {
    try {
        const response = await axios.get(productUrl + `adminproduct/${module}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function fetchProducts({ module }: { module: string }) {
    try {
        let url = `adminproduct/${module}`;
        const response = await axios.get(`${productUrl}${url}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getProductList({
    module,
    page,
    perPage,
    searchName
}: {
    module: string;
    page: number;
    perPage: number;
    searchName: string;
}) {
    try {
        const response = await axios.get(productUrl + `adminproduct/${module}/list?page=${page}&per_page=${perPage}&name=${searchName}`);
        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}

export async function getStoreAdd({ module, values, id }: { module: string; values: any; id: any }) {
    try {
        let url = `adminproduct/${module}/add`;
        if (id !== undefined && id !== '' && id !== 0) {
            url = `adminproduct/${module}/update`;
        }

        const response = await axios.post(productUrl + url, values, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getStoreList({ module, page, perPage }: { module: string; page: number; perPage: number }) {
    try {
        const response = await axios.get(productUrl + `adminproduct/${module}/list?page=${page}&per_page=${perPage}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}

export async function getProductSearchList({
    module,
    page,
    perPage,
    searchName
}: {
    module: string;
    page: number;
    perPage: number;
    searchName: string;
}) {
    try {
        const response = await axios.get(productUrl + `adminproduct/${module}/list?page=${page}&per_page=${perPage}&name=${searchName}`);

        return response.data.data; // as Products[];
    } catch (error) {
        return error;
    }
}

export async function getProductListData({ parent_module, module }: { parent_module: string; module: string }) {
    try {
        const response = await axios.get(productUrl + `${parent_module}/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}
export async function getAttributeProductListData({
    parent_module,
    module,
    values
}: {
    parent_module: string;
    module: string;
    values: any;
}) {
    try {
        const response = await axios.post(productUrl + `${parent_module}/${module}`, values);
        // const response = await axios.get(productUrl + `${parent_module}/${module}`);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getProductAttributesListData({
    parent_module,
    module,
    productId,
    id
}: {
    parent_module: string;
    module: string;
    productId: any;
    id: any;
}) {
    try {
        const response = await axios.get(productUrl + `${parent_module}/${module}/${productId}/${id}`);
        return response.data;
    } catch (error) {
        return error;
    }
}

export async function getRelatedProducts(id: string | undefined) {
    return await axios.post('/api/product/related', { id });
}
// export async function getPaginationList(module: string, page, perPage) {
//     return await axios.post(`/api/${module}`, { id });
// }

export async function getProductReviews() {
    return await axios.get('/api/review/list');
}

export async function getDashbordStatistics() {
    return await axios.get(reportUrl + 'getdashboardstats');
}
