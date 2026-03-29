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
        Header: 'Name',
        accessor: 'countryName'
    },
    {
        Header: 'Country ISO',
        accessor: 'countryIso'
    },
    {
        Header: 'Created At',
        accessor: 'createdAt'
    },
    {
        Header: 'Status',
        accessor: 'countryStatus'
    },
    {
        Header: 'Action',
        accessor: 'action'
    }
];

export const formatRowData = (rawData: any) =>
    rawData.map((info: any) => ({
        id: info.id,
        countryName: info.countryName,
        countryIso: info.countryIso,
        countryStatus: info.countryStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <Link className="edit_icon" to={`/locations/countries-add/${info.id}`} aria-label="edit country">
                <IconEdit />
            </Link>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    try {
        const response = await getLocationsList({ parent_module: 'locations', module: 'countries', page: pageNo, perPage: perPage });
        console.log(response);
        return response;
    } catch (err: any) {
        console.error(err);
    }
};
