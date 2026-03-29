import { getPageList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Role Name',
        accessor: 'roleName'
    },
    {
        Header: 'Description',
        accessor: 'description'
    },
    {
        Header: 'isDefault',
        accessor: 'isDefault'
    },
    {
        Header: 'Status',
        accessor: 'roleStatus'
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
        roleName: info.roleName,
        description: info.description,
        isDefault: info.isDefault,
        roleStatus: info.roleStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/rolesadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getPageList({ module: 'roles', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
