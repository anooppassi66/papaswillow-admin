import { getBannerList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Notification Name',
        accessor: 'notificationName'
    },
    {
        Header: 'Status',
        accessor: 'notificationStatus'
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
        notificationName: info.notificationName,
        notificationOrder: info.notificationOrder,
        notificationStatus: info.notificationStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/notifications/notificationsform/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    // const response = await fetch(`http://10.10.11.113:8080/api/v1/auth/roles/list?page=${pageNo}&per_page=5`);
    const response: any = await getBannerList({ module: 'notification', page: pageNo, perPage: perPage });
    console.log(response);

    const data = await response;
    return data;
    //   fetch(
    //     `https://reqres.in/api/users?page=${pageNo}&per_page=5`
    //   ).then((res) => res.json().then((data) => console.log(data)));
};
