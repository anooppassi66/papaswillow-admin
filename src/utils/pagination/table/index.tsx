import React, { useMemo } from 'react';
import { useTable } from 'react-table';
import Loader from '../../../ui-component/Loader';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { styled } from '@mui/system';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css

const CustomTableCell = styled(TableCell)(({}) => ({
    fontWeight: 'bold!important',
    color: 'rgba(255,255,255,0.75)!important'
}));

const CustomBodyTableCell = styled(TableCell)(({}) => ({
    color: 'rgba(255,255,255,0.75)'
}));

type AppTableProps = {
    columns: any;
    data: any;
    isLoading: boolean;
    manualPagination?: boolean;
};

const AppTable: React.FC<AppTableProps> = ({ columns, data, isLoading, manualPagination = false }) => {
    const columnData = useMemo(() => columns, [columns]);
    const rowData = useMemo(() => data, [data]);

    const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } = useTable({
        columns: columnData,
        data: rowData
    });
    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
                <>
                    <TableContainer component={Paper} style={{ maxHeight: 500 }}>
                        <Table stickyHeader {...getTableProps()}>
                            <TableHead>
                                {headerGroups.map((headerGroup) => (
                                    <TableRow {...headerGroup.getHeaderGroupProps()}>
                                        {headerGroup.headers.map((column) => (
                                            <CustomTableCell {...column.getHeaderProps()}>{column.render('Header')}</CustomTableCell>
                                        ))}
                                        {/* <CustomTableCell>Action</CustomTableCell> */}
                                    </TableRow>
                                ))}
                            </TableHead>
                            <TableBody {...getTableBodyProps()}>
                                {rows.length > 0 ? (
                                    rows &&
                                    rows.map((row, i) => {
                                        prepareRow(row);
                                        return (
                                            <TableRow {...row.getRowProps()}>
                                                {row.cells.map((cell) => {
                                                    return (
                                                        <CustomBodyTableCell {...cell.getCellProps()}>
                                                            <span style={{ textTransform: 'uppercase' }}>{cell.render('Cell')}</span>
                                                        </CustomBodyTableCell>
                                                    );
                                                })}
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <CustomBodyTableCell colSpan={columns.length} style={{ textAlign: 'center' }}>
                                            No data found
                                        </CustomBodyTableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    {manualPagination}
                </>
            )}
        </>
    );
};

export default AppTable;
