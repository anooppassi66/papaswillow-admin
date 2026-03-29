import { getPageAdd, getPageList } from 'api/services';
import { IconEdit } from '@tabler/icons-react';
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
        Header: 'User Name',
        accessor: 'userName'
    },
    {
        Header: 'Email',
        accessor: 'email'
    },
    {
        Header: 'Status',
        accessor: 'userStatus'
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
        userName: info.userName,
        email: info.email,
        userStatus: info.userStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'), //info.createdAt,
        action: (
            <>
                <Link className="edit_icon" to={`/users/userAdd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo = 1, perPage: number) => {
    const response: any = await getPageList({ module: 'users', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
