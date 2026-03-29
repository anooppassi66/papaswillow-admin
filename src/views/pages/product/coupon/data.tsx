import { getStoreAdd, getStoreList } from 'api/services';
import { Link } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import { IconTrash, IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Coupon Code',
        accessor: 'couponCode'
    },
    {
        Header: 'Start Date',
        accessor: 'couponStartDate'
    },
    {
        Header: 'End Date',
        accessor: 'couponEndDate'
    },
    {
        Header: 'Coupon Type',
        accessor: 'couponType'
    },
    {
        Header: 'Status',
        accessor: 'status'
    },

    {
        Header: 'Created At',
        accessor: 'createdAt'
    },
    {
        Header: 'Action',
        accessor: 'action'
    }
];

export const formatRowData = (rawData: any) =>
    rawData.map((info: any) => ({
        id: info.id,
        couponCode: info.couponCode,
        couponStartDate: format(new Date(info.couponStartDate), 'dd/MM/yyyy H:m:s'),
        couponEndDate: format(new Date(info.couponEndDate), 'dd/MM/yyyy H:m:s'),
        couponType: info.couponType,
        status: info.couponStatus,
        createdAt: format(new Date(info.updateAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/coupon/couponadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getStoreList({ module: 'coupons', page: pageNo, perPage: perPage });

    const data = await response;
    return data;
};
