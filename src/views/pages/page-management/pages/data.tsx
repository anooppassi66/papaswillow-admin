import { getLocationsList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Page Name',
        accessor: 'pageName'
    },
    {
        Header: 'Status',
        accessor: 'pageStatus'
    },
    {
        Header: 'Created By',
        accessor: 'createdBy'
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
        pageName: info.pageName,
        pageStatus: info.pageStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/pages/pageadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getLocationsList({ parent_module: 'management', module: 'pages', page: pageNo, perPage: perPage });
    console.log(response);

    const data = await response;
    return data;
};
