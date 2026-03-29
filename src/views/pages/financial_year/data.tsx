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
        Header: 'isDefault',
        accessor: 'isDefault'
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
        isDefault: info.isDefault,
        status: info.status,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/financial_year_add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'financialyear', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
