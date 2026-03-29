import { getLocationsList, getProductList } from 'api/services';
import { Link } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import { IconTrash, IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';


export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Attribute Name',
        accessor: 'attributeName'
    },
    {
        Header: 'Description',
        accessor: 'attributeDesc'
    },
    {
        Header: 'Status',
        accessor: 'attributeStatus'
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
        attributeName: info.attributeName,
        attributeDesc: info.attributeDesc,
        attributeStatus: info.attributeStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/product/attributes/attributesadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    // const response = await fetch(`http://10.10.11.113:8020/api/v1/auth/roles/list?page=${pageNo}&per_page=5`);
    const response: any = await getProductList({ module:'productattributes', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
    //   fetch(
    //     `https://reqres.in/api/users?page=${pageNo}&per_page=5`
    //   ).then((res) => res.json().then((data) => console.log(data)));
};