import { IconEdit } from '@tabler/icons-react';
import { getPageList } from 'api/services';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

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
        Header: 'Module Name',
        accessor: 'moduleName'
    },
    {
        Header: 'Description',
        accessor: 'description'
    },
    {
        Header: 'Flag',
        accessor: 'flag'
    },
    {
        Header: 'Status',
        accessor: 'permissionsStatus'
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
        name: info.name,
        moduleName: info.moduleName,
        description: info.description,
        flag: info.flag,
        permissionsStatus: info.permissionsStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/permissionsadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getPageList({ module: 'permissions', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
