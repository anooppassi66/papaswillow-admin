import { getOrdersList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Order Id',
        accessor: 'autoOrderId'
    },
    {
        Header: 'Total Amount',
        accessor: 'totalAmount'
    },
    {
        Header: 'Delivery Charges',
        accessor: 'deliveryCharges'
    },
    {
        Header: 'Status',
        accessor: 'orderStatus'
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
        autoOrderId: info.autoOrderId,
        deliveryCharges: info.deliveryCharges,
        orderStatus: info.OrderDetails[0]?.itemDetailStatus, // info.orderStatus,
        totalAmount: info.totalAmount,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/orders-add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getOrdersList({ module: 'ordersinfo', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
