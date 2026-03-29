import { getStoreList } from 'api/services';
import { Link } from 'react-router-dom';
// import { Button, IconButton } from '@mui/material';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Image',
        accessor: 'logo'
    },
    {
        Header: 'Name',
        accessor: 'storeName'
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
        logo: (
            <>
                <img src={info.storeLogo} height="40px" width="40px"></img>
            </>
        ),
        storeName: info.storeName,
        status: info.storeStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/store/storeadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getStoreList({ module: 'store', page: pageNo, perPage: perPage });

    const data = await response;
    return data;
};
