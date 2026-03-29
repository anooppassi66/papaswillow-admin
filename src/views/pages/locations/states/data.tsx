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
        accessor: 'stateName'
    },
    {
        Header: 'Country',
        accessor: 'countryId'
    },
    {
        Header: 'Created At',
        accessor: 'createdAt'
    },
    {
        Header: 'Status',
        accessor: 'stateStatus'
    },
    {
        Header: 'Action',
        accessor: 'action'
    }
];

export const formatRowData = (rawData: any) =>
    rawData.map((info: any) => ({
        id: info.id,
        stateName: info.stateName,
        countryId: info.country.countryName,
        isDefault: info.isDefault,
        stateStatus: info.stateStatus,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/locations/states-add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getLocationsList({ parent_module: 'locations', module: 'states', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
