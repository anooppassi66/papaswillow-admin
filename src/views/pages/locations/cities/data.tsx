import {  getLocationsList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Citi Name',
        accessor: 'cityName'
    },
    {
        Header: 'State',
        accessor: 'stateId'
    },
    {
        Header: 'Country',
        accessor: 'countryId'
    },
    {
        Header: 'isDefault',
        accessor: 'isDefault'
    },
    {
        Header: 'Status',
        accessor: 'cityStatus'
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
        cityName: info.cityName,
        stateId: info.state.stateName,
        countryId: info.country.countryName,
        isDefault: info.isDefault,
        cityStatus: info.cityStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/locations/cities-add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getLocationsList({ parent_module: 'locations', module: 'cities', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
