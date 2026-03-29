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
        Header: 'Name',
        accessor: 'brandName'
    },
    {
        Header: 'Description',
        accessor: 'description'
    },
    {
        Header: 'Status',
        accessor: 'brandStatus'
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
        brandName: info.brandName,
        description: info.brandDesc,
        brandStatus: info.brandStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/brands/brandsadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'productbrands', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
