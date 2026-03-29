import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import ErrorBoundary from './ErrorBoundary';
import Loadable from 'ui-component/Loadable';
import AuthGuard from 'utils/route-guard/AuthGuard';

import { loader as productsLoader, productLoader } from 'api/products';
import VisibilityPanel from 'views/forms/data-grid/ColumnVisibility/VisibilityPanel';
import { Lazy } from 'yup';
//import AssignPermissionsList from 'views/pages/assign-permissions/AssignPermissionsList';

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));
const DashboardAnalytics = Loadable(lazy(() => import('views/dashboard/Analytics')));

// widget routing
const WidgetStatistics = Loadable(lazy(() => import('views/widget/Statistics')));
const WidgetData = Loadable(lazy(() => import('views/widget/Data')));
const WidgetChart = Loadable(lazy(() => import('views/widget/Chart')));

// forms component routing
const FrmComponentsTextfield = Loadable(lazy(() => import('views/forms/components/TextField')));
const FrmComponentsButton = Loadable(lazy(() => import('views/forms/components/Button')));
const FrmComponentsCheckbox = Loadable(lazy(() => import('views/forms/components/Checkbox')));
const FrmComponentsRadio = Loadable(lazy(() => import('views/forms/components/Radio')));
const FrmComponentsSwitch = Loadable(lazy(() => import('views/forms/components/Switch')));
const FrmComponentsAutoComplete = Loadable(lazy(() => import('views/forms/components/AutoComplete')));
const FrmComponentsSlider = Loadable(lazy(() => import('views/forms/components/Slider')));
const FrmComponentsDateTime = Loadable(lazy(() => import('views/forms/components/DateTime')));

// forms plugins layout
const FrmLayoutLayout = Loadable(lazy(() => import('views/forms/layouts/Layouts')));
const FrmLayoutMultiColumnForms = Loadable(lazy(() => import('views/forms/layouts/MultiColumnForms')));
const FrmLayoutActionBar = Loadable(lazy(() => import('views/forms/layouts/ActionBar')));
const FrmLayoutStickyActionBar = Loadable(lazy(() => import('views/forms/layouts/StickyActionBar')));

// forms plugins routing
const FrmAutocomplete = Loadable(lazy(() => import('views/forms/plugins/AutoComplete')));
const FrmMask = Loadable(lazy(() => import('views/forms/plugins/Mask')));
const FrmClipboard = Loadable(lazy(() => import('views/forms/plugins/Clipboard')));
const FrmRecaptcha = Loadable(lazy(() => import('views/forms/plugins/Recaptcha')));
const FrmWysiwugEditor = Loadable(lazy(() => import('views/forms/plugins/WysiwugEditor')));
const FrmModal = Loadable(lazy(() => import('views/forms/plugins/Modal')));
const FrmTooltip = Loadable(lazy(() => import('views/forms/plugins/Tooltip')));
const FrmDropzone = Loadable(lazy(() => import('views/forms/plugins/Dropzone')));

// table routing
const TableBasic = Loadable(lazy(() => import('views/forms/tables/TableBasic')));
const TableDense = Loadable(lazy(() => import('views/forms/tables/TableDense')));
const TableEnhanced = Loadable(lazy(() => import('views/forms/tables/TableEnhanced')));
const TableData = Loadable(lazy(() => import('views/forms/tables/TableData')));
const TableCustomized = Loadable(lazy(() => import('views/forms/tables/TablesCustomized')));
const TableStickyHead = Loadable(lazy(() => import('views/forms/tables/TableStickyHead')));
const TableCollapsible = Loadable(lazy(() => import('views/forms/tables/TableCollapsible')));

// data-grid routing
const DataGridBasic = Loadable(lazy(() => import('views/forms/data-grid/DataGridBasic')));
const DataGridInlineEditing = Loadable(lazy(() => import('views/forms/data-grid/InlineEditing')));
const DataGridColumnGrouping = Loadable(lazy(() => import('views/forms/data-grid/ColumnGroups')));
const DataGridSaveRestoreState = Loadable(lazy(() => import('views/forms/data-grid/SaveRestoreState')));
const DataGridQuickFilter = Loadable(lazy(() => import('views/forms/data-grid/QuickFilter')));
const DataGridColumnVisibility = Loadable(lazy(() => import('views/forms/data-grid/ColumnVisibility')));
const DataGridColumnVirtualization = Loadable(lazy(() => import('views/forms/data-grid/ColumnVirtualization')));
const DataGridColumnMenu = Loadable(lazy(() => import('views/forms/data-grid/ColumnMenu')));

// forms validation
const FrmFormsValidation = Loadable(lazy(() => import('views/forms/forms-validation')));
const FrmFormsWizard = Loadable(lazy(() => import('views/forms/forms-wizard')));

// chart routing
const ChartApexchart = Loadable(lazy(() => import('views/forms/chart/Apexchart')));
const OrgChartPage = Loadable(lazy(() => import('views/forms/chart/OrgChart')));

// pricing page routing
const PagesPrice1 = Loadable(lazy(() => import('views/pages/pricing/Price1')));
const PagesPrice2 = Loadable(lazy(() => import('views/pages/pricing/Price2')));

// utilities routing
const UtilsTypography = Loadable(lazy(() => import('views/utilities/Typography')));
const UtilsColor = Loadable(lazy(() => import('views/utilities/Color')));
const UtilsShadow = Loadable(lazy(() => import('views/utilities/Shadow')));
const UtilsAnimation = Loadable(lazy(() => import('views/utilities/Animation')));
const UtilsGrid = Loadable(lazy(() => import('views/utilities/Grid')));

// sample page routing
const SamplePage = Loadable(lazy(() => import('views/sample-page')));

//Custom Newly added by Developer @ShafiAhamed
const DynamicFrm = Loadable(lazy(() => import('views/forms/dynamic-frm/Dynamic')));
const UsersList = Loadable(lazy(() => import('views/pages/usersmaster/users-list/UsersList')));
const UsersAdd = Loadable(lazy(() => import('views/pages/usersmaster/users-list/userFormSubmit')));
const ProductList = Loadable(lazy(() => import('views/pages/product/ProductList')));
const ProductAdd = Loadable(lazy(() => import('views/pages/product/productFormSubmit')));
const RolesList = Loadable(lazy(() => import('views/pages/roles/RoleList')));
const RolesAdd = Loadable(lazy(() => import('views/pages/roles/RoleFormSubmit')));
const PermissionsList = Loadable(lazy(() => import('views/pages/permissions/PermissionsList')));
const PermissionsAdd = Loadable(lazy(() => import('views/pages/permissions/PermissionsFormSubmit')));
const Profile = Loadable(lazy(() => import('views/pages/profile/profileFormSubmit')));

const ProductLabelsList = Loadable(lazy(() => import('views/pages/product/product-labels/ProductLabelsList')));
const ProductLabelsAdd = Loadable(lazy(() => import('views/pages/product/product-labels/ProductLabelsFormSubmit')));
const ProductCollectionList = Loadable(lazy(() => import('views/pages/product/product-collection/ProductCollectionList')));
const ProductCollectionAdd = Loadable(lazy(() => import('views/pages/product/product-collection/ProductCollectionFormSubmit')));
const ProductTagsList = Loadable(lazy(() => import('views/pages/product/product_tags/ProductTagsList')));
const ProductTagsAdd = Loadable(lazy(() => import('views/pages/product/product_tags/ProductTagsFormSubmit')));
const StoreList = Loadable(lazy(() => import('views/pages/product/store/StoreList')));
const StoreAdd = Loadable(lazy(() => import('views/pages/product/store/StoreFormSubmit')));

const CouponList = Loadable(lazy(() => import('views/pages/product/coupon/CouponList')));
const CouponAdd = Loadable(lazy(() => import('views/pages/product/coupon/CouponFormSubmit')));

const AttributesList = Loadable(lazy(() => import('views/pages/product/attributes/AttributesList')));
const AttributesAdd = Loadable(lazy(() => import('views/pages/product/attributes/AttributesFormSubmit')));

const AssignPermissionsList = Loadable(lazy(() => import('views/pages/assign-permissions/AssignPermissionsList')));
const AssignPermissionsAdd = Loadable(lazy(() => import('views/pages/assign-permissions/AssignPermissionsFormSubmit')));

const CountriesList = Loadable(lazy(() => import('views/pages/locations/countries/CountriesList')));
const CountriesAdd = Loadable(lazy(() => import('views/pages/locations/countries/CountriesFormSubmit')));

const StatesList = Loadable(lazy(() => import('views/pages/locations/states/StatesList')));
const StatesAdd = Loadable(lazy(() => import('views/pages/locations/states/StatesFormSubmit')));

const CitiesList = Loadable(lazy(() => import('views/pages/locations/cities/CitiesList')));
const CitiesAdd = Loadable(lazy(() => import('views/pages/locations/cities/CitiesFormSubmit')));
const PageList = Loadable(lazy(() => import('views/pages/page-management/pages/PageList')));
const PageForm = Loadable(lazy(() => import('views/pages/page-management/pages/PageFormSubmit')));

const BannerList = Loadable(lazy(() => import('views/pages/page-management/banner/BannerList')));
const BannerForm = Loadable(lazy(() => import('views/pages/page-management/banner/BannerFormSubmit')));

const NotificationsList = Loadable(lazy(() => import('views/pages/page-management/notifications/NotificationsList')));
const NotificatiosForm = Loadable(lazy(() => import('views/pages/page-management/notifications/NotificationsFormSubmit')));

const BrandsList = Loadable(lazy(() => import('views/pages/product/brands/BrandsList')));
const BrandsAdd = Loadable(lazy(() => import('views/pages/product/brands/BrandsFormSubmit')));

const OrdersList = Loadable(lazy(() => import('views/pages/orders/OrdersList')));
const OrdersAdd = Loadable(lazy(() => import('views/pages/orders/OrdersFormSubmit')));
const CategoriesList = Loadable(lazy(() => import('views/pages/product/categories/CategoriesList')));
const CategoriesAdd = Loadable(lazy(() => import('views/pages/product/categories/CategoriesFormSubmit')));
const ReviewsList = Loadable(lazy(() => import('views/pages/product/reviews/ReviewsList')));
const ReviewsAdd = Loadable(lazy(() => import('views/pages/product/reviews/ReviewsFormSubmit')));

const StockList = Loadable(lazy(() => import('views/pages/stock/StockList')));
const StockAdd = Loadable(lazy(() => import('views/pages/stock/StockFormSubmit')));

const StockInventoryList = Loadable(lazy(() => import('views/pages/stockinventory/StockInventoryList')));
const StocinventoryAdd = Loadable(lazy(() => import('views/pages/stockinventory/StockInventoryFormSubmit')));
const Stocinventoryview = Loadable(lazy(() => import('views/pages/stockinventory/StockInventoryView')));

const FinancialYearList = Loadable(lazy(() => import('views/pages/financial_year/FinancialYearList')));
const FinancialYearAdd = Loadable(lazy(() => import('views/pages/financial_year/FinancialYearFormSubmit')));

const CustomerRatingsList = Loadable(lazy(() => import('views/pages/customer-ratings/CustomerRatingsList')));
const CustomerRatingsAdd = Loadable(lazy(() => import('views/pages/customer-ratings/CustomerRatingsFormSubmit')));

const TaxesList = Loadable(lazy(() => import('views/pages/taxes/TaxesList')));
const TaxesAdd = Loadable(lazy(() => import('views/pages/taxes/TaxesFormSubmit')));

const ShippingRulesList = Loadable(lazy(() => import('views/pages/shipping-rules/ShippingRulesList')));
const ShippingRulesAdd = Loadable(lazy(() => import('views/pages/shipping-rules/ShippingRulesFormSubmit')));

const CategoryWiseProduct = Loadable(lazy(() => import('views/pages/reports/CategoryWiseProduct')));
const StockProductInfo = Loadable(lazy(() => import('views/pages/reports/StockProductInfo')));
const TotalSales = Loadable(lazy(() => import('views/pages/reports/TotalSales')));
const StockPrices = Loadable(lazy(() => import('views/pages/reports/StockPrices')));
const StockQuantity = Loadable(lazy(() => import('views/pages/reports/StockQuantity')));
const PaymentsMadeSuppliers = Loadable(lazy(() => import('views/pages/reports/PaymentsMadeSuppliers')));
const ExistingStockValuation = Loadable(lazy(() => import('views/pages/reports/ExistingStockValuation')));
const YearlyProfitLossesStatement = Loadable(lazy(() => import('views/pages/reports/YearlyProfitLossesStatement')));
const YearlyStockReport = Loadable(lazy(() => import('views/pages/reports/YearlyStockReport')));
const ReportsCreditDebitDetailsProvided = Loadable(lazy(() => import('views/pages/reports/ReportsCreditDebitDetailsProvided')));

const InventoryList = Loadable(lazy(() => import('views/pages/inventory/InventoryList')));
const InventoryAdd = Loadable(lazy(() => import('views/pages/inventory/InventoryFormSubmit')));
const Inventoryview = Loadable(lazy(() => import('views/pages/inventory/InventoryView')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
    path: '/',
    element: (
        <AuthGuard>
            <MainLayout />
        </AuthGuard>
    ),
    children: [
        {
            path: '/forms/dynamic-form',
            element: <DynamicFrm />
        },
        {
            path: '/profile',
            element: <Profile />
            //element: <VisibilityPanel />
        },
        {
            path: '/users',
            element: <UsersList />
            //element: <VisibilityPanel />
        },
        {
            path: '/users/useradd',
            element: <UsersAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/users/useradd/:id',
            element: <UsersAdd />
        },
        {
            path: '/products',
            element: <ProductList />
        },

        {
            path: 'products/productsadd',
            element: <ProductAdd />
        },
        {
            path: 'products/productsadd/:id',
            element: <ProductAdd />
        },

        {
            path: '/roles',
            element: <RolesList />
        },
        {
            path: '/rolesadd',
            element: <RolesAdd />
        },
        {
            path: '/rolesadd/:id',
            element: <RolesAdd />
        },
        {
            path: '/permissions',
            element: <PermissionsList />
        },
        {
            path: '/permissionsadd',
            element: <PermissionsAdd />
        },
        {
            path: '/permissionsadd/:id',
            element: <PermissionsAdd />
        },
        {
            path: 'pages',
            element: <PageList />
        },
        {
            path: 'pages/pageadd',
            element: <PageForm />
        },
        {
            path: 'pages/pageadd/:id',
            element: <PageForm />
        },
        {
            path: 'banners',
            element: <BannerList />
        },
        {
            path: 'banners/bannerform',
            element: <BannerForm />
        },
        {
            path: 'banners/bannerform/:id',
            element: <BannerForm />
        },
        {
            path: 'notifications',
            element: <NotificationsList />
        },
        {
            path: 'notifications/notificationsform',
            element: <NotificatiosForm />
        },
        {
            path: 'notifications/notificationsform/:id',
            element: <NotificatiosForm />
        },
        {
            path: 'product/store',
            element: <StoreList />
        },
        {
            path: 'product/store/storeadd',
            element: <StoreAdd />
        },
        {
            path: 'product/store/storeadd/:id',
            element: <StoreAdd />
        },
        {
            path: 'product/coupon',
            element: <CouponList />
        },
        {
            path: 'product/coupon/couponadd',
            element: <CouponAdd />
        },
        {
            path: 'product/coupon/couponadd/:id',
            element: <CouponAdd />
        },

        {
            path: 'product/attributes',
            element: <AttributesList />
        },
        {
            path: 'product/attributes/attributesadd',
            element: <AttributesAdd />
        },
        {
            path: 'product/attributes/attributesadd/:id',
            element: <AttributesAdd />
        },
        {
            path: '/widget/statistics',
            element: <WidgetStatistics />
        },
        {
            path: '/widget/data',
            element: <WidgetData />
        },
        {
            path: '/widget/chart',
            element: <WidgetChart />
        },
        {
            path: '/components/text-field',
            element: <FrmComponentsTextfield />
        },
        {
            path: '/components/button',
            element: <FrmComponentsButton />
        },
        {
            path: '/components/checkbox',
            element: <FrmComponentsCheckbox />
        },
        {
            path: '/components/radio',
            element: <FrmComponentsRadio />
        },
        {
            path: '/components/autocomplete',
            element: <FrmComponentsAutoComplete />
        },
        {
            path: '/components/slider',
            element: <FrmComponentsSlider />
        },
        {
            path: '/components/switch',
            element: <FrmComponentsSwitch />
        },
        {
            path: '/components/date-time',
            element: <FrmComponentsDateTime />
        },
        {
            path: '/forms/layouts/layouts',
            element: <FrmLayoutLayout />
        },
        {
            path: '/forms/layouts/multi-column-forms',
            element: <FrmLayoutMultiColumnForms />
        },
        {
            path: '/forms/layouts/action-bar',
            element: <FrmLayoutActionBar />
        },
        {
            path: '/forms/layouts/sticky-action-bar',
            element: <FrmLayoutStickyActionBar />
        },
        {
            path: '/forms/frm-autocomplete',
            element: <FrmAutocomplete />
        },
        {
            path: '/forms/frm-mask',
            element: <FrmMask />
        },
        {
            path: '/forms/frm-clipboard',
            element: <FrmClipboard />
        },
        {
            path: '/forms/frm-recaptcha',
            element: <FrmRecaptcha />
        },
        {
            path: '/forms/frm-wysiwug',
            element: <FrmWysiwugEditor />
        },
        {
            path: '/forms/frm-modal',
            element: <FrmModal />
        },
        {
            path: '/forms/frm-tooltip',
            element: <FrmTooltip />
        },
        {
            path: '/forms/frm-dropzone',
            element: <FrmDropzone />
        },
        {
            path: '/tables/tbl-basic',
            element: <TableBasic />
        },
        {
            path: '/tables/tbl-dense',
            element: <TableDense />
        },
        {
            path: '/tables/tbl-enhanced',
            element: <TableEnhanced />
        },
        {
            path: '/tables/tbl-data',
            element: <TableData />
        },
        {
            path: '/tables/tbl-customized',
            element: <TableCustomized />
        },
        {
            path: '/tables/tbl-sticky-header',
            element: <TableStickyHead />
        },
        {
            path: '/tables/tbl-collapse',
            element: <TableCollapsible />
        },
        {
            path: '/data-grid/data-grid-basic',
            element: <DataGridBasic />
        },
        {
            path: '/data-grid/data-grid-inline-editing',
            element: <DataGridInlineEditing />
        },
        {
            path: '/data-grid/data-grid-column-groups',
            element: <DataGridColumnGrouping />
        },
        {
            path: '/data-grid/data-grid-save-restore',
            element: <DataGridSaveRestoreState />
        },
        {
            path: '/data-grid/data-grid-quick-filter',
            element: <DataGridQuickFilter />
        },
        {
            path: '/data-grid/data-grid-column-visibility',
            element: <DataGridColumnVisibility />
        },
        {
            path: '/data-grid/data-grid-column-virtualization',
            element: <DataGridColumnVirtualization />
        },
        {
            path: '/data-grid/data-grid-column-menu',
            element: <DataGridColumnMenu />
        },
        {
            path: 'forms/charts/apexchart',
            element: <ChartApexchart />
        },
        {
            path: '/forms/charts/orgchart',
            element: <OrgChartPage />
        },
        {
            path: '/forms/forms-validation',
            element: <FrmFormsValidation />
        },
        {
            path: '/forms/forms-wizard',
            element: <FrmFormsWizard />
        },
        {
            path: '/pages/price/price1',
            element: <PagesPrice1 />
        },
        {
            path: '/pages/price/price2',
            element: <PagesPrice2 />
        },

        {
            path: '/utils/util-typography',
            element: <UtilsTypography />
        },
        {
            path: '/utils/util-color',
            element: <UtilsColor />
        },
        {
            path: '/utils/util-shadow',
            element: <UtilsShadow />
        },
        {
            path: '/utils/util-animation',
            element: <UtilsAnimation />
        },
        {
            path: '/utils/util-grid',
            element: <UtilsGrid />
        },
        {
            path: '/sample-page',
            element: <SamplePage />
        },
        {
            path: '/dashboard/default',
            element: <DashboardDefault />
        },
        {
            path: '/dashboard/analytics',
            element: <DashboardAnalytics />
        },
        {
            path: '/product/product-labels',
            element: <ProductLabelsList />
        },
        {
            path: '/product/product-labels-add',
            element: <ProductLabelsAdd />
        },

        {
            path: '/product/product-labels-add/:id',
            element: <ProductLabelsAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/dashboard/analytics',
            element: <DashboardAnalytics />
        },
        {
            path: '/product/product-collection',
            element: <ProductCollectionList />
        },
        {
            path: '/product/product-collection-add',
            element: <ProductCollectionAdd />
        },

        {
            path: '/product/product-collection-add/:id',
            element: <ProductCollectionAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/assign-permissions',
            element: <AssignPermissionsList />
            //element: <VisibilityPanel />
        },
        {
            path: '/assign-permissions-add',
            element: <AssignPermissionsAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/assign-permissions-add/:id',
            element: <AssignPermissionsAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/stock',
            element: <StockList />
            //element: <VisibilityPanel />
        },
        {
            path: '/stockAdd',
            element: <StockAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/stockAdd/:id',
            element: <StockAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/stockinventory',
            element: <StockInventoryList />
            //element: <VisibilityPanel />
        },
        {
            path: '/stockinventoryAdd',
            element: <StocinventoryAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/stockinventoryview/:id',
            element: <Stocinventoryview />
            //element: <VisibilityPanel />
        },
        {
            path: '/inventory',
            element: <InventoryList />
            //element: <VisibilityPanel />
        },
        {
            path: '/inventoryAdd',
            element: <InventoryAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/inventoryview/:id',
            element: <Inventoryview />
            //element: <VisibilityPanel />
        },

        {
            path: '/finanical_year',
            element: <FinancialYearList />
        },
        {
            path: '/financial_year_add',
            element: <FinancialYearAdd />
        },
        {
            path: '/financial_year_add/:id',
            element: <FinancialYearAdd />
        },
        {
            path: '/customer-ratings',
            element: <CustomerRatingsList />
        },
        {
            path: '/customer-ratings/add',
            element: <CustomerRatingsAdd />
        },
        {
            path: '/customer-ratings/add/:id',
            element: <CustomerRatingsAdd />
        },
        {
            path: '/taxes',
            element: <TaxesList />
        },
        {
            path: '/taxes/add',
            element: <TaxesAdd />
        },
        {
            path: '/taxes/add/:id',
            element: <TaxesAdd />
        },
        {
            path: '/shipping-rules',
            element: <ShippingRulesList />
        },
        {
            path: '/shipping-rules/add',
            element: <ShippingRulesAdd />
        },
        {
            path: '/shipping-rules/add/:id',
            element: <ShippingRulesAdd />
        },
        {
            path: '/product/product_tags',
            element: <ProductTagsList />
        },
        {
            path: '/product/product_tags_add',
            element: <ProductTagsAdd />
        },

        {
            path: '/product/product_tags_add/:id',
            element: <ProductTagsAdd />
        },
        {
            path: '/product/brands',
            element: <BrandsList />
        },
        {
            path: '/product/brands/brandsadd',
            element: <BrandsAdd />
        },
        {
            path: '/product/brands/brandsadd/:id',
            element: <BrandsAdd />
        },

        {
            path: '/product/categories',
            element: <CategoriesList />
        },
        {
            path: '/product/categories/categoriesadd',
            element: <CategoriesAdd />
        },
        {
            path: '/product/categories/categoriesadd/:id',
            element: <CategoriesAdd />
        },

        {
            path: '/locations/countries',
            element: <CountriesList />
        },
        {
            path: '/locations/countries-add',
            element: <CountriesAdd />
        },

        {
            path: '/locations/countries-add/:id',
            element: <CountriesAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/locations/states',
            element: <StatesList />
        },
        {
            path: '/locations/states-add',
            element: <StatesAdd />
        },

        {
            path: '/locations/states-add/:id',
            element: <StatesAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/locations/cities',
            element: <CitiesList />
        },
        {
            path: '/locations/cities-add',
            element: <CitiesAdd />
        },

        {
            path: '/locations/cities-add/:id',
            element: <CitiesAdd />
            //element: <VisibilityPanel />
        },

        {
            path: '/orders',
            element: <OrdersList />
            //element: <VisibilityPanel />
        },
        {
            path: '/orders-add',
            element: <OrdersAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/orders-add/:id',
            element: <OrdersAdd />
            //element: <VisibilityPanel />
        },
        {
            path: '/product/reviews',
            element: <ReviewsList />
            //element: <VisibilityPanel />
        },
        {
            path: '/product/reviews/reviewsadd/',
            element: <ReviewsAdd />
        },

        {
            path: '/product/reviews/reviewsadd/:id',
            element: <ReviewsAdd />
        },

        {
            path: '/reports/categorywiseproduct',
            element: <CategoryWiseProduct />
        },
        {
            path: '/reports/stockproductinfo',
            element: <StockProductInfo />
        },
        {
            path: '/reports/TotalSales',
            element: <TotalSales />
        },
        {
            path: '/reports/StockPrices',
            element: <StockPrices />
        },
        {
            path: '/reports/StockQuantity',
            element: <StockQuantity />
        },
        {
            path: '/reports/PaymentsMadeSuppliers',
            element: <PaymentsMadeSuppliers />
        },
        {
            path: '/reports/ExistingStockValuation',
            element: <ExistingStockValuation />
        },
        {
            path: '/reports/YearlyProfitLossesStatement',
            element: <YearlyProfitLossesStatement />
        },
        {
            path: '/reports/YearlyStockReport',
            element: <YearlyStockReport />
        },
        {
            path: '/reports/ReportsCreditDebitDetailsProvided',
            element: <ReportsCreditDebitDetailsProvided />
        }
    ]
};

export default MainRoutes;
