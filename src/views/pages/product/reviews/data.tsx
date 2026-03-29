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
        Header: 'Reviewer',
        accessor: 'reviewer'
    },
    {
        Header: 'Rating',
        accessor: 'rating'
    },
    {
        Header: 'Description',
        accessor: 'description'
    },

    {
        Header: 'Status',
        accessor: 'reviewStatus'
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
        reviewer: info.reviewer,
        description: info.description,
        rating: info.rating,
        reviewStatus: info.reviewStatus,

        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/reviews/reviewsadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'productreviews', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};