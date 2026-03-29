import { getProductSearchList } from 'api/services';
import { Link } from 'react-router-dom';
import { IconEdit } from '@tabler/icons-react';
import { format } from 'date-fns';
import QrCodeGenerator from './QrCodeGenerator';
import ProductPreview from './ProductPreview';

export const columns = [
    {
        Header: 'Id',
        accessor: 'id'
    },
    {
        Header: 'Image',
        accessor: 'image'
    },
    {
        Header: 'QR code',
        accessor: 'qrCode'
    },
    {
        Header: 'Name',
        accessor: 'name'
    },
    // {
    //     Header: 'Product Preview',
    //     accessor: 'productpreview'
    // },
    {
        Header: 'SKU',
        accessor: 'sku'
    },
    {
        Header: 'Status',
        accessor: 'status'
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
        name: info.name ? info.name.toUpperCase() : '-',
        image: (
            <>
                <img src={info.image} height="80px" width="80px"></img>
            </>
        ),
        qrCode: (
            <>
                <QrCodeGenerator
                    id={info.id}
                    name={info.name}
                    productLink={`https://papaswillow.com/product/${encodeURIComponent(info.name)}`}
                />
            </>
        ),
        sku: info.sku,
        status: info.status,
        createdAt: format(new Date(info.createdAt), 'dd/MM/yyyy H:m:s'),
        // productpreview: (
        //     <>
        //         <ProductPreview {...info} />
        //     </>
        // ),
        action: (
            <>
                <Link className="edit_icon" to={`/products/productsadd/${info.id}`} aria-label="theme logo">
                    <IconEdit />
                </Link>
            </>
        )
    }));

export const getData = async (pageNo: number, perPage: number, searchName: string) => {
    const response: any = await getProductSearchList({ module: 'products', page: pageNo, perPage: perPage, searchName: searchName });

    const data = await response;
    return data;
    // const response = await fetch(`https://reqres.in/api/users?page=${pageNo}&per_page=5&delay=1`);
    // const data = await response.json();
    // return data;
    //   fetch(
    //     `https://reqres.in/api/users?page=${pageNo}&per_page=5`
    //   ).then((res) => res.json().then((data) => console.log(data)));
};
