// third-party
import { FormattedMessage } from 'react-intl';

// assets
import {
    IconDashboard,
    IconDeviceAnalytics,
    IconUserCheck,
    IconMessages,
    IconMail,
    IconUserSquareRounded,
    IconBasket,
    IconCurrentLocation,
    IconUsers,
    IconUserPentagon,
    IconUserHexagon,
    IconUserStar,
    IconBasketFilled,
    IconBooks,
    IconStack2,
    IconVectorTriangle,
    IconStars,
    IconReceiptTax,
    IconShip,
    IconReport
} from '@tabler/icons-react';

// type
import { NavItemType } from 'types';

const icons = {
    IconDashboard: IconDashboard,
    IconDeviceAnalytics: IconDeviceAnalytics,
    IconUserCheck: IconUserCheck,
    IconMessages: IconMessages,
    IconMail: IconMail,
    IconBasket: IconBasket,
    IconCurrentLocation: IconCurrentLocation,
    IconUsers: IconUsers,
    IconUserSquareRounded: IconUserSquareRounded,
    IconUserPentagon: IconUserPentagon,
    IconUserHexagon: IconUserHexagon,
    IconUserStar: IconUserStar,
    IconBasketFilled: IconBasketFilled,
    IconBooks: IconBooks,
    IconStack2: IconStack2,
    IconVectorTriangle: IconVectorTriangle,
    IconStars: IconStars,
    IconReceiptTax: IconReceiptTax,
    IconShip: IconShip,
    IconReport: IconReport
};

// ==============================|| MENU ITEMS - NAVIGATION ||============================== //

const navigation: NavItemType = {
    id: 'navigation',
    title: <FormattedMessage id="Navigation" />,
    type: 'group',
    children: [        
        {
            id: 'masters',
            title: <FormattedMessage id="Masters" />,
            icon: icons.IconUserSquareRounded,
            type: 'collapse',
            breadcrumbs: false,
            children: [
                {
                    id: 'users',
                    title: <FormattedMessage id="Users" />,
                    type: 'item',
                    url: '/users',
                    breadcrumbs: false
                },

                {
                    id: 'roles',
                    title: <FormattedMessage id="Roles" />,
                    type: 'item',
                    url: '/roles',
                    breadcrumbs: false
                },
                {
                    id: 'permissions',
                    title: <FormattedMessage id="Permissions" />,
                    type: 'item',
                    url: '/permissions',
                    breadcrumbs: false
                }
            ]
        },

        {
            id: 'page_management',
            title: <FormattedMessage id="page_management" />,
            icon: icons.IconUserHexagon,
            type: 'collapse',
            breadcrumbs: false,
            children: [
                {
                    id: 'pages',
                    title: <FormattedMessage id="pages" />,
                    type: 'item',
                    url: '/pages',
                    breadcrumbs: false
                },
                {
                    id: 'banner',
                    title: <FormattedMessage id="Banner" />,
                    type: 'item',
                    url: '/banners',
                    breadcrumbs: false
                },
                {
                    id: 'notifications',
                    title: <FormattedMessage id="Notifications" />,
                    type: 'item',
                    url: '/notifications',
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'locations',
            title: <FormattedMessage id="locations" />,
            type: 'collapse',
            icon: icons.IconCurrentLocation,
            children: [
                {
                    id: 'countries',
                    title: <FormattedMessage id="Countries" />,
                    type: 'item',
                    url: '/locations/countries',
                    breadcrumbs: false
                },
                {
                    id: 'states',
                    title: <FormattedMessage id="States" />,
                    type: 'item',
                    url: '/locations/states',
                    breadcrumbs: false
                },
                {
                    id: 'cities',
                    title: <FormattedMessage id="cities" />,
                    type: 'item',
                    url: '/locations/cities',
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'products',
            title: <FormattedMessage id="products" />,
            type: 'collapse',
            icon: icons.IconBasket,
            children: [
                {
                    id: 'product',
                    title: <FormattedMessage id="product" />,
                    type: 'item',
                    url: '/products',
                    breadcrumbs: false
                },
                {
                    id: 'Attributes',
                    title: <FormattedMessage id="Attributes" />,
                    type: 'item',
                    url: '/product/attributes',
                    breadcrumbs: false
                },
                {
                    id: 'store',
                    title: <FormattedMessage id="store" />,
                    type: 'item',
                    url: '/product/store',
                    breadcrumbs: false
                },
                {
                    id: 'Coupon',
                    title: <FormattedMessage id="Coupon" />,
                    type: 'item',
                    url: '/product/coupon',
                    breadcrumbs: false
                },
                {
                    id: 'product_tags',
                    title: <FormattedMessage id="product_tags" />,
                    type: 'item',
                    url: '/product/product_tags',
                    breadcrumbs: false
                },
                {
                    id: 'product-labels',
                    title: <FormattedMessage id="product-labels" />,
                    type: 'item',
                    url: '/product/product-labels',
                    breadcrumbs: false
                },
                {
                    id: 'product-collection',
                    title: <FormattedMessage id="product-collection" />,
                    type: 'item',
                    url: '/product/product-collection',
                    breadcrumbs: false
                },
                {
                    id: 'brands',
                    title: <FormattedMessage id="brands" />,
                    type: 'item',
                    url: '/product/brands',
                    breadcrumbs: false
                },
                {
                    id: 'Categories',
                    title: <FormattedMessage id="Categories" />,
                    type: 'item',
                    url: '/product/categories',
                    breadcrumbs: false
                },
                {
                    id: 'reviews',
                    title: <FormattedMessage id="reviews" />,
                    type: 'item',
                    url: '/product/reviews',
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'assign-permissions',
            title: <FormattedMessage id="assign-permissions" />,
            type: 'item',
            url: '/assign-permissions',
            icon: icons.IconUserStar,
            breadcrumbs: false
        },
        // {
        //     id: 'stock',
        //     title: <FormattedMessage id="stock" />,
        //     type: 'item',
        //     url: '/stock',
        //     icon: icons.IconBooks,
        //     breadcrumbs: false
        // },
        {
            id: 'stock-inventory',
            title: <FormattedMessage id="stock-inventory" />,
            type: 'item',
            url: '/stockinventory',
            icon: icons.IconStack2,
            breadcrumbs: false
        },
        {
            id: 'inventory',
            title: <FormattedMessage id="inventory" />,
            type: 'item',
            url: '/inventoryAdd',
            icon: icons.IconStack2,
            breadcrumbs: false
        },
        {
            id: 'orders',
            title: <FormattedMessage id="orders" />,
            type: 'item',
            url: '/orders',
            icon: icons.IconBasketFilled,
            breadcrumbs: false
        },
        {
            id: 'finanical_year',
            title: <FormattedMessage id="finanical_year" />,
            type: 'item',
            url: '/finanical_year',
            icon: icons.IconVectorTriangle,
            breadcrumbs: false
        },
        {
            id: 'customer-ratings',
            title: <FormattedMessage id="customer-ratings" />,
            type: 'item',
            url: '/customer-ratings',
            icon: icons.IconStars,
            breadcrumbs: false
        },
        {
            id: 'Taxes',
            title: <FormattedMessage id="Taxes" />,
            type: 'item',
            url: '/taxes',
            icon: icons.IconReceiptTax,
            breadcrumbs: false
        },
        {
            id: 'shipping-rules',
            title: <FormattedMessage id="shipping-rules" />,
            type: 'item',
            url: '/shipping-rules',
            icon: icons.IconShip,
            breadcrumbs: false
        },
        {
            id: 'reports',
            title: <FormattedMessage id="reports" />,
            type: 'collapse',
            icon: icons.IconReport,
            children: [
                {
                    id: 'StockProductInfo',
                    title: <FormattedMessage id="StockProductInfo" />,
                    type: 'item',
                    url: '/reports/stockproductinfo',
                    breadcrumbs: false
                },
                {
                    id: 'CategoryWiseProduct',
                    title: <FormattedMessage id="CategoryWiseProduct" />,
                    type: 'item',
                    url: '/reports/categorywiseproduct',
                    breadcrumbs: false
                }
                // {
                //     id: 'TotalSales',
                //     title: <FormattedMessage id="TotalSales" />,
                //     type: 'item',
                //     url: '/reports/TotalSales',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'StockPrices',
                //     title: <FormattedMessage id="StockPrices" />,
                //     type: 'item',
                //     url: '/reports/StockPrices',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'StockQuantity',
                //     title: <FormattedMessage id="StockQuantity" />,
                //     type: 'item',
                //     url: '/reports/StockQuantity',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'PaymentsMadeSuppliers',
                //     title: <FormattedMessage id="PaymentsMadeSuppliers" />,
                //     type: 'item',
                //     url: '/reports/PaymentsMadeSuppliers',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'ExistingStockValuation',
                //     title: <FormattedMessage id="ExistingStockValuation" />,
                //     type: 'item',
                //     url: '/reports/ExistingStockValuation',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'YearlyProfitLossesStatement',
                //     title: <FormattedMessage id="YearlyProfitLossesStatement" />,
                //     type: 'item',
                //     url: '/reports/YearlyProfitLossesStatement',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'YearlyStockReport',
                //     title: <FormattedMessage id="YearlyStockReport" />,
                //     type: 'item',
                //     url: '/reports/YearlyStockReport',
                //     breadcrumbs: false
                // },
                // {
                //     id: 'ReportsCreditDebitDetailsProvided',
                //     title: <FormattedMessage id="ReportsCreditDebitDetailsProvided" />,
                //     type: 'item',
                //     url: '/reports/ReportsCreditDebitDetailsProvided',
                //     breadcrumbs: false
                // }
            ]
        }
    ]
};

export default navigation;
