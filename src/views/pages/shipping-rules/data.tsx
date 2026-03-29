import { getProductList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Shipment Name',
        accessor: 'shipmentName'
    },
    {
        Header: 'Shipment Type',
        accessor: 'shipmentType'
    },
    {
        Header: 'Shipment Range',
        accessor: 'shipmentRange'
    },
    {
        Header: 'Shipment Fee',
        accessor: 'shipmentFee'
    },
    {
        Header: 'Status',
        accessor: 'shipmentStatus'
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
        shipmentName: info.shipmentName,
        shipmentType: info.shipmentType,
        shipmentRange: info.shipmentRange,
        shipmentFee: info.shipmentFee,
        shipmentStatus: info.shipmentStatus,
        createdBy: info.createdBy,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        action: (
            <>
                <Link className="edit_icon" to={`/shipping-rules/add/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number) => {
    const response: any = await getProductList({ module: 'producttaxes', page: pageNo, perPage: perPage });
    console.log(response);
    const data = await response;
    return data;
};
