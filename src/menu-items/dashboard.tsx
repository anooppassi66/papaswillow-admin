// third-party
import { FormattedMessage } from 'react-intl';

// assets
import { IconDashboard, IconDeviceAnalytics, IconUserCheck } from '@tabler/icons-react';

// type
import { NavItemType } from 'types';

const icons = {
    IconDashboard: IconDashboard,
    IconDeviceAnalytics: IconDeviceAnalytics,
    IconUserCheck: IconUserCheck
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboard: NavItemType = {
    id: 'dashboard1',
    icon: icons.IconDashboard,
    type: 'group',
    children: [
        {
            id: 'default',
            title: <FormattedMessage id="default" />,
            type: 'item',
            url: '/dashboard/default',
            icon: icons.IconDashboard,
            breadcrumbs: false
        },
        {
            id: 'usermaster',
            title: <FormattedMessage id="usermaster" />,
            type: 'item',
            url: '/users/users',
            icon: icons.IconUserCheck,
            breadcrumbs: false
        },
        {
            id: 'product',
            title: <FormattedMessage id="product" />,
            type: 'item',
            url: '/products',
            icon: icons.IconUserCheck,
            breadcrumbs: false,
            children: [
                {
                    id: 'productlabels',
                    title: <FormattedMessage id="productlabels" />,
                    type: 'item',
                    url: '/products/productlabels',
                    icon: icons.IconUserCheck,
                    breadcrumbs: false
                }
            ]
        },
        {
            id: 'Roles',
            title: <FormattedMessage id="roles" />,
            type: 'item',
            url: '/roles',
            icon: icons.IconUserCheck,
            breadcrumbs: false
        }
    ]
};

export default dashboard;
