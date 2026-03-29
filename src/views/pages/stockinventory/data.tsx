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
        Header: 'Financial Year',
        accessor: 'financialYear'
    },
    {
        Header: 'Product',
        accessor: 'product'
    },
    {
        Header: 'Attribute',
        accessor: 'variationName'
    },
    {
        Header: 'Stock',
        accessor: 'stock'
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
        financialYear: info.financialYear,
        product: info.product.name ? info.product.name.toUpperCase() : '-',
        variationName: info.stockDetails[0].variationName,
        stock: info.received + info.returned - info.issued,
        status: info.status,
        stockType: info.stockType,
        stockDetails: info.stockDetails,

        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/stockinventoryview/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number, searchName: string) => {
    const response: any = await getProductList({ module: 'stock', page: pageNo, perPage: perPage, searchName: searchName });
    const data = await response;
    return data;
};
