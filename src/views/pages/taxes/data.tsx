import { getProductList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Title',
        accessor: 'title'
    },
    {
        Header: 'Percentage',
        accessor: 'percentage'
    },
    {
        Header: 'Priority',
        accessor: 'priority'
    },
    {
        Header: 'Status',
        accessor: 'taxStatus'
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
        title: info.title,
        percentage: info.percentage,
        priority: info.priority,
        taxStatus: info.taxStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/taxes/add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'producttaxes', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
