import React, { useEffect, useState } from 'react';
// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import { Button, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import DoDisturbAltIcon from '@mui/icons-material/DoDisturbAlt';
import UploadIcon from '@mui/icons-material/Upload';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

// project imports
import useScriptRef from 'hooks/useScriptRef';

// ===========================|| User Form Submit ||=========================== //

const ProductMedia = () => {
    //const theme = useTheme();
    const scriptedRef = useScriptRef();

    useEffect(() => {
        //changePassword('123456');
    }, []);

    const [text, setText] = useState('');

    const handleChange = (value) => {
        setText(value);
    };

    function createData(preview: string, filename: string, size: number, action: string) {
        return { preview, filename, size, action };
    }

    const rows = [
        createData('yes', 'screen-1', 100, 'uploaded'),
        createData('no', 'screen-2', 120, 'modified'),
        createData('yes', 'screen-3', 140, 'deleted')
    ];

    return (
        <>
            <Box sx={{ mb: 2 }}>
                <Card sx={{ border: '1px solid rgba(255,255,255,0.3)', borderRadius: '3px' }}>
                    <Typography
                        sx={{
                            bgcolor: 'rgba(255, 255, 255, 0.1)',
                            color: 'rgba(255, 255, 255, 0.75)',
                            p: '10px 16px',
                            borderBottom: '1px solid rgba(255,255,255,0.25)'
                        }}
                    >
                        Media
                    </Typography>
                    <CardContent>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}>
                            <Stack spacing={2} direction="row">
                                <Button variant="contained" component="label" startIcon={<AddIcon />}>
                                    Add Files
                                    <input type="file" hidden />
                                </Button>
                                <Button variant="outlined" component="label" startIcon={<UploadIcon />}>
                                    Start Upload
                                </Button>
                                <Button variant="outlined" component="label" startIcon={<DoDisturbAltIcon />}>
                                    Cancel Upload
                                </Button>
                                <Button variant="outlined" component="label" startIcon={<DeleteIcon />}>
                                    Delete
                                </Button>
                            </Stack>
                        </Grid>
                        <Grid item xs={12} sx={{ marginBottom: 2 }}>
                            <TableContainer component={Paper}>
                                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>PREVIEW</TableCell>
                                            <TableCell>FILENAME</TableCell>
                                            <TableCell>SIZE</TableCell>
                                            <TableCell>ACTION</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {rows.map((row) => (
                                            <TableRow key={row.preview} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                                <TableCell component="th" scope="row">
                                                    {row.preview}
                                                </TableCell>
                                                <TableCell>{row.filename}</TableCell>
                                                <TableCell>{row.size}</TableCell>
                                                <TableCell>{row.action}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
        </>
    );
};

export default ProductMedia;
