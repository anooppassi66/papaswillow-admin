import { getPageList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Customer Name',
        accessor: 'customerName'
    },
    {
        Header: 'Customer Category',
        accessor: 'customerCategory'
    },
    {
        Header: 'Customer Rating',
        accessor: 'customerRating'
    },
    {
        Header: 'Status',
        accessor: 'customerStatus'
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
        customerName: info.customerName,
        customerCategory: info.customerCategory,
        customerRating: info.customerRating,
        customerStatus: info.customerStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/customer-ratings/add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getPageList({ module: 'cratings', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
