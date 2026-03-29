import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';
import Grid from '@mui/material/Grid';
import { gridSpacing } from 'store/constant';

type PageChangeHandler = (page: number) => void;
type PaginationProps = {
    pageChangeHandler: PageChangeHandler;
    totalRows: number;
    rowsPerPage: number;
    currentPage: number;
};

const Pagination: React.FC<PaginationProps> = ({ pageChangeHandler, totalRows, rowsPerPage, currentPage }) => {
    const noOfPages = Math.ceil(totalRows / rowsPerPage);
    const [visiblePages, setVisiblePages] = useState<number[]>([]);

    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoNext, setCanGoNext] = useState(true);

    const [pageFirstRecord, setPageFirstRecord] = useState(1);
    const [pageLastRecord, setPageLastRecord] = useState(rowsPerPage);

    const onNextPage = () => {
        if (currentPage < noOfPages) {
            pageChangeHandler(currentPage + 1);
        }
        updateVisiblePages(currentPage + 1);
    };

    const onPrevPage = () => {
        if (currentPage > 1) {
            pageChangeHandler(currentPage - 1);
        }
        updateVisiblePages(currentPage - 1);
    };

    const onPageSelect = (pageNo: number) => {
        pageChangeHandler(pageNo);
        updateVisiblePages(pageNo);
    };

    useEffect(() => {
        updateVisiblePages(currentPage);
    }, [noOfPages, currentPage]);

    const updateVisiblePages = (page: number) => {
        const start = Math.floor((page - 1) / 5) * 5 + 1;
        const newVisiblePages = Array.from({ length: 5 }, (_, i) => start + i).filter(num => num <= noOfPages);
        setVisiblePages(newVisiblePages);

        setCanGoBack(page > 1);
        setCanGoNext(page < noOfPages);
    };

    useEffect(() => {
        const skipFactor = (currentPage - 1) * rowsPerPage;
        if (typeof skipFactor !== 'number' || isNaN(skipFactor)) {
            return;
        }
        setPageFirstRecord(skipFactor + 1);
    }, [currentPage]);

    useEffect(() => {
        const count = pageFirstRecord + rowsPerPage;
        setPageLastRecord(count > totalRows ? totalRows : count - 1);
    }, [pageFirstRecord, rowsPerPage, totalRows]);

    return (
        <>
            {noOfPages > 1 ? (
                <div className={styles.pagination}>
                    <div className={styles.pageInfo}>
                        Showing {pageFirstRecord} - {pageLastRecord} of {totalRows}
                    </div>
                    <Grid item xs={12}>
                        <Grid container justifyContent="space-between" spacing={gridSpacing}>
                            <Grid item>
                                <button className={styles.pageBtn} onClick={onPrevPage} disabled={!canGoBack}>
                                    &#8249;
                                </button>
                                {visiblePages.map((num) => (
                                    <button
                                        key={num}
                                        onClick={() => onPageSelect(num)}
                                        className={`${styles.pageBtn}  ${num === currentPage ? styles.activeBtn : ''}`}
                                    >
                                        {num}
                                    </button>
                                ))}
                                <button className={styles.pageBtn} onClick={onNextPage} disabled={!canGoNext}>
                                    &#8250;
                                </button>
                            </Grid>
                        </Grid>
                    </Grid>
                </div>
            ) : null}
        </>
    );
};

export default Pagination;
