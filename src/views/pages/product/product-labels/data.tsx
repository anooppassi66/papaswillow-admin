import { getProductList } from 'api/services';
import { Link } from 'react-router-dom';
// import { Button, IconButton } from '@mui/material';
import { IconEdit } from '@tabler/icons-react';
import format from 'date-fns/format';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Name',
        accessor: 'name'
    },
    {
        Header: 'Description',
        accessor: 'description'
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
        name: info.productLabelName,
        description: info.description,
        status: info.productLabelStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/product-labels-add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'productlabel', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
