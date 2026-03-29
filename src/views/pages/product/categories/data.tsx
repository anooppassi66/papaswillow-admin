import { getProductSearchList } from 'api/services';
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
        accessor: 'categoryName'
    },
    {
        Header: 'Display Name',
        accessor: 'categoryDisplayName'
    },
    // {
    //     Header: 'Order',
    //     accessor: 'categoryOrder'
    // },
    {
        Header: 'Parent Name',
        accessor: 'parentId'
    },
    {
        Header: 'Status',
        accessor: 'categoryStatus'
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
        categoryName: info.categoryName,
        categoryDisplayName: info.categoryDisplayName,
        categoryOrder: info.categoryOrder,
        parentId: info.parentId,
        categoryStatus: info.categoryStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/categories/categoriesadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number, searchName: string) => {
    const response: any = await getProductSearchList({
        module: 'productcategories',
        page: pageNo,
        perPage: perPage,
        searchName: searchName
    });
    console.log(response);
    const data = await response;
    return data;
};
