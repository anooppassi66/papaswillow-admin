import React, { useEffect, useState } from 'react';
import { color, styled } from '@mui/system';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import 'react-quill/dist/quill.snow.css';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useField, useFormikContext } from 'formik';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { getProductListData, getProductsAdd, getAttributeProductListData } from 'api/services';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import FormControlLabel from '@mui/material/FormControlLabel';
import TableHead from '@mui/material/TableHead';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Radio from '@mui/material/Radio';
import { AddCircleOutline } from '@mui/icons-material';
import { useParams } from 'react-router';
import AttributeUpdateForm from './attributeUpdateForm';
import EditIcon from '@mui/icons-material/Edit';
import Loader from 'ui-component/Loader';

const FormContainer = styled(Box)(() => ({
    '.MuiTypography-subtitle1': {
        fontSize: '12px',
        fontWeight: 700,
        color: '#fff'
    },
    '.MuiLink-root': {
        fontSize: '12px',
        fontWeight: 700,
        color: '#3cd2a5',
        textDecoration: 'none',
        marginRight: '5px'
    },
    '.MuiTypography-h2': {
        fontSize: '28px',
        fontWeight: 600,
        color: '#fff'
    },
    '.MuiCard-root': {
        border: '1px solid rgba(255,255,255,0.3)',
        borderRadius: '3px',
        '.Mui-Button-Box': {
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.25)',
            display: 'flex'
        },
        '.MuiTypography-body1': {
            color: 'rgba(255, 255, 255, 0.75)'
        },
        '.MuiTypography-h5': {
            color: 'rgba(255, 255, 255, 0.75)',
            padding: '0px'
        },
        '.label-head': {
            color: 'rgba(255, 255, 255, 0.75)',
            display: 'block',
            marginBottom: '6px'
        },
        '.MuiTableCell-head': {
            padding: '8px 16px'
        }
    }
}));

const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    bgcolor: 'rgba(29, 40, 53, 0.95)',
    borderRadius: '8px',
    boxShadow: 4,
    overflowY: 'auto',
    maxHeight: '80%'
};

const deletepoupstyle = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '400px',
    bgcolor: 'rgba(29, 40, 53, 0.95)',
    borderRadius: '8px',
    boxShadow: 4,
    color: '#3cd2a5',
    padding: '30px'
};

interface Attribute {
    [x: string]: number;
    id: number;
    attributeName: string;
    attributeContent: string;
}

// interface AttributeValue {
//     id: number;
//     title: string;
//     color: string;
//     isDefault: boolean;
// }

interface Row {
    attributeId: any;
    attributeValue: any;
    id: number;
    attribute: string;
    values: any[];
    value: string;
}

const ProductAttributes: React.FC = () => {
    const [openVariations, setOpenVariations] = useState(false);
    const [deleteVariations, setDeleteVariations] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    // const [successStatus, setSuccessStatus] = useState('');
    // const [responceMessage, setResponceMessage] = useState('');
    const [attId, setAttId] = useState('');
    const [priceField] = useField('price');
    const handleOpenVariations = (attId: any) => {
        setAttId(attId);
        setOpenVariations(true);
    };
    const handleDeleteVariations = (attId: any, id: nuber) => {
        setAttId(attId);
        setDeleteVariations(true);
    };

    const { setFieldValue, values } = useFormikContext<{
        productId: string | undefined;
        attributesData: Row[];
    }>();
    const [attributes, setAttributes] = useState<Attribute[]>([]);
    // const [attributeRows, setAttributeRows] = useState([{ attributePrice: false, attributeQuantity: '', isDefault: '' }]);
    const { id } = useParams();
    const [attributeRows, setAttributeRows] = useState([]);
    const [attributeListHead, setAttributeListHead] = useState([]);
    const [attributeListContent, setAttributeListContent] = useState([]);
    const [rows, setRows] = useState([
        {
            id: 1,
            values: [],
            attributeValue: '',
            attributeId: ''
        }
    ]);
    const [attributesListDataField] = useField('attributesListData');
    console.log(attributesListDataField);
    const handleAttributeAddRow = () => {
        setAttributeRows([
            ...attributeRows,
            {
                attributePrice: 0, //priceField.value,
                attributeQuantity: 0,
                // isDefault: attributeListContent.length === 0 ? (attributeRows.length === 0 ? true : false) : false,
                isDefault: true,
                rows: [
                    {
                        id: rows.length + 1,
                        attributeValue: '',
                        values: [],
                        attributeId: ''
                    }
                ]
            }
        ]);
    };

    const handleAddRow = (index: number) => {
        // debugger;
        const updatedAttributeRows = attributeRows.map((attrow, i) => {
            if (i === index) {
                return {
                    ...attrow,
                    rows: [
                        ...attrow.rows,
                        {
                            id: attrow.rows.length + 1,
                            attributeValue: '',
                            values: [],
                            attributeId: ''
                        }
                    ]
                };
            }
            return attrow;
        });
        setAttributeRows(updatedAttributeRows);
    };

    const handleRemoveRow = (attindex: number, rowindex: any) => {
        const updatedAttributeRows = attributeRows.map((attrow, i) => {
            if (i === attindex) {
                return {
                    ...attrow,
                    rows: attrow.rows.filter((_: any, j: any) => j !== rowindex)
                };
            }
            return attrow;
        });
        setAttributeRows(updatedAttributeRows);
        setFieldValue('attributesData', updatedAttributeRows);
    };

    const handleChangeAttribute = (attindex: number, rowindex: any, value: string) => {
        // debugger;
        if (rowindex > 0) {
            console.log(attributeRows);
            const filteredUsers = attributeRows[attindex].rows.filter((user) => user.attributeId === value);

            console.log(filteredUsers);
            if (filteredUsers.length > 0) {
                alert('Attribute Already selected...');
                return;
            }
        }
        const updatedAttributeRows = attributeRows.map((attrow, i) => {
            if (i === attindex) {
                return {
                    ...attrow,
                    rows: attrow.rows.map((row: any, j: any) => {
                        if (j === rowindex) {
                            const attribute = attributes.find((attr) => attr.id === parseInt(value));
                            return {
                                ...row,
                                attributeId: value,
                                values: attribute ? JSON.parse(attribute.attributeContent) : [],
                                attributeValue: ''
                            };
                        }
                        return row;
                    })
                };
            }
            return attrow;
        });
        setAttributeRows(updatedAttributeRows);
    };

    const handleChangeValue = (attindex: number, rowindex: any, value: string) => {
        const updatedAttributeRows = attributeRows.map((attrow, i) => {
            if (i === attindex) {
                return {
                    ...attrow,
                    rows: attrow.rows.map((row: any, j: any) => {
                        if (j === rowindex) {
                            return {
                                ...row,
                                attributeValue: value
                            };
                        }
                        return row;
                    })
                };
            }
            return attrow;
        });
        setAttributeRows(updatedAttributeRows);
        setFieldValue('attributesData', updatedAttributeRows);
    };

    const handleSaveAttribute = async () => {
        // console.log(attributeRows);
        // return;
        const data = {
            attributesData: attributeRows,
            productId: id
        };
        data.attributesData.map((attrow, i) => {
            if (attrow.isDefault) attrow.isDefault = 'Y';
            else attrow.isDefault = 'N';
            attrow?.rows.map((attval: { values: undefined }) => {
                attval.values = undefined;
            });
        });

        try {
            const response = await getProductsAdd({
                module: 'products/variations',
                values: data
            });

            if (response.status === 200) {
                //data display start
                const headRow = response.data.map((item: { attributeContent: string; attributePrice: any; attributeSalePrice: any }) => {
                    const headContent = JSON.parse(item.attributeContent);

                    const headData = headContent.map((name: { attributeName: any }) => {
                        return {
                            ...name,
                            attributePrice: item.attributePrice,
                            attributeSalePrice: item.attributeSalePrice,
                            attributeName: name.attributeName
                        };
                    });
                    return headData;
                });

                // Flatten the array
                const flattenedArray = headRow.flat();

                // Remove duplicates based on attributeName
                const uniqueArray: any = Array.from(new Set(flattenedArray.map((item: { attributeName: any }) => item.attributeName))).map(
                    (attributeName) => {
                        return flattenedArray.find((item: { attributeName: unknown }) => item.attributeName === attributeName);
                    }
                );

                let contentData: any = [];

                headRow.map((headContentData: any[], index: string | number) => {
                    contentData[index] = {}; // Ensure each index is initialized as an object
                    headContentData.map((head) => {
                        contentData[index][head.attributeName] = head.attributeValueName;
                        contentData[index]['attributePrice'] = head.attributePrice;
                        contentData[index]['attributeSalePrice'] = head.attributeSalePrice;
                    });
                });
                setAttributeRows([]);
                setAttributeListContent(contentData);
                setAttributeListHead(uniqueArray);
                //data display end
            } else {
                console.log(attributeRows);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const fetchStore = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productattributes'
                });
                if (response.status === 200) {
                    const updatedData = response.data.data.map((item: { id: any }) => ({
                        ...item,
                        attributeId: item.id,
                        selected: false
                    }));
                    setAttributes(updatedData);
                }
            } catch (error) {
                console.error('Failed to fetch attributes:', error);
            }
        };
        fetchStore();
    }, [getProductListData, setAttributes]);

    useEffect(() => {
        const initialRows = values.attributesData?.map((item) => {
            const attribute = attributes.find((attr) => attr.attributeId === parseInt(item.attributeId));
            return {
                ...item,
                values: attribute && attribute.attributeContent ? JSON.parse(attribute.attributeContent) : []
            };
        });
        setRows(initialRows || []);
    }, [attributes, values.attributesData]);

    useEffect(() => {
        const headRow = attributesListDataField.value.map(
            (item: { attributeContent: string; attributePrice: any; attributeSalePrice: any; attributeQuantity: any }, index: any) => {
                const headContent = JSON.parse(item.attributeContent);

                const headData = headContent.map((name: { attributeName: any }) => {
                    return {
                        ...name,
                        attributePrice: item.attributePrice,
                        attributeSalePrice: item.attributeSalePrice,
                        attributeQuantity: item.attributeQuantity,
                        id: item.id,
                        attributeName: name.attributeName
                    };
                });
                return headData;
            }
        );

        // Flatten the array
        const flattenedArray = headRow.flat();

        // Remove duplicates based on attributeName
        const uniqueArray = Array.from(new Set(flattenedArray.map((item: { attributeName: any }) => item.attributeName))).map(
            (attributeName) => {
                return flattenedArray.find((item: { attributeName: unknown }) => item.attributeName === attributeName);
            }
        );

        console.log(headRow);
        let contentData: React.SetStateAction<never[]> = [];

        headRow.forEach((headContentData: any[], index: string | number) => {
            contentData[index] = {}; // Ensure each index is initialized as an object
            headContentData.forEach(
                (head: {
                    attributeName: string | number;
                    attributeValueName: any;
                    attributePrice: any;
                    attributeSalePrice: any;
                    attributeQuantity: any;
                    id: any;
                }) => {
                    contentData[index][head.attributeName] = head.attributeValueName;
                    contentData[index]['attributePrice'] = head.attributePrice;
                    contentData[index]['attributeSalePrice'] = head.attributeSalePrice;
                    contentData[index]['attributeQuantity'] = head.attributeQuantity;
                    contentData[index]['id'] = head.id;
                }
            );
        });

        setAttributeListContent(contentData);
        setAttributeListHead(uniqueArray);
    }, [attributesListDataField.value]);

    const [age, setAge] = React.useState('');

    const handleChange = (event: SelectChangeEvent) => {
        setAge(event.target.value as string);
    };
    const handleCloseVariations = () => {
        setOpenVariations(false);
    };
    const handleCloseDeleteVariations = () => {
        setDeleteVariations(false);
    };
    const [successStatus, setSuccessStatus] = useState('');
    const [responceMessage, setResponceMessage] = useState('');
    const attributeDeleteVariations = async (attId: string, id: string | undefined) => {
        setLoading(true);
        let val = { productId: id, id: attId };
        try {
            const response = await getAttributeProductListData({
                parent_module: 'adminproduct/products',
                module: 'variations/delete',
                values: val
            });
            if (response.status === 200) {
                setSuccessStatus('success');
                setResponceMessage('Attribute delete successfully...');
                setTimeout(() => {
                    setDeleteVariations(false);
                    window.location.reload();
                }, 1500);
            }
        } catch (error) {
            console.error('Failed to fetch attributes:', error);
        }
    };
    return (
        <FormContainer>
            <Box sx={{ mb: 2, mt: 2 }}>
                {loading && (
                    <Stack>
                        <Loader />
                    </Stack>
                )}
                <Card>
                    <Box className="Mui-Button-Box" alignItems={'center'} justifyContent={'space-between'}>
                        <Typography>Attributes</Typography>
                        <Stack direction="row">
                            <Button onClick={handleAttributeAddRow} variant="contained" color="primary">
                                Add New variant
                                <IconButton sx={{ padding: '0px 0px 0px 5px' }}>
                                    <AddCircleOutline />
                                </IconButton>
                            </Button>
                        </Stack>
                    </Box>
                    <CardContent>
                        <Typography variant="h5">
                            Adding new variant helps the product to have many options, such as stock, price, quantity.
                        </Typography>
                        {attributeRows.map((attrow, attindex) => (
                            <Grid container alignItems="flex-start" justifyContent="flex-start">
                                <Grid item xs={12}>
                                    <TableContainer>
                                        <Table>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell colSpan={3} style={{ borderBottom: 'none' }}>
                                                        <Grid container spacing={2}>
                                                            <Grid item xs={2} sx={{ mt: 3 }}>
                                                                <FormControlLabel
                                                                    control={
                                                                        <Radio
                                                                            value="instock"
                                                                            name={`default`}
                                                                            checked={attrow.isDefault}
                                                                            onChange={() => {
                                                                                const updatedAttributeRows = attributeRows.map(
                                                                                    (row, index) => {
                                                                                        //if (index === attindex) {
                                                                                        return {
                                                                                            ...row,
                                                                                            isDefault: index === attindex
                                                                                        };
                                                                                        // }
                                                                                        return row;
                                                                                    }
                                                                                );
                                                                                setAttributeRows(updatedAttributeRows);
                                                                            }}
                                                                            inputProps={{ 'aria-label': 'default' }}
                                                                        />
                                                                    }
                                                                    label={<Typography variant="subtitle1">IsDefault</Typography>}
                                                                />
                                                            </Grid>
                                                            <Grid item xs={5}>
                                                                <label htmlFor={`price-${attindex}`} className="label-head">
                                                                    Price
                                                                </label>
                                                                <TextField
                                                                    fullWidth
                                                                    id={`price-${attindex}`}
                                                                    name={`price`}
                                                                    value={attrow.attributePrice}
                                                                    placeholder="Price"
                                                                    onChange={(e) => {
                                                                        const selectedState = e.target.value;
                                                                        setAttributeRows(
                                                                            attributeRows.map((row, index) => {
                                                                                if (index === attindex) {
                                                                                    return {
                                                                                        ...row,
                                                                                        attributePrice: selectedState
                                                                                    };
                                                                                }
                                                                                return row;
                                                                            })
                                                                        );
                                                                    }}
                                                                />
                                                            </Grid>
                                                            <Grid item xs={5}>
                                                                <label htmlFor={`quantity-${attindex}`} className="label-head">
                                                                    Quantity
                                                                </label>
                                                                <TextField
                                                                    fullWidth
                                                                    id={`quantity-${attindex}`}
                                                                    name={`quantity`}
                                                                    value={attrow.attributeQuantity}
                                                                    placeholder="Quantity"
                                                                    onChange={(e) => {
                                                                        const selectedState = e.target.value;
                                                                        setAttributeRows(
                                                                            attributeRows.map((row, index) => {
                                                                                if (index === attindex) {
                                                                                    return {
                                                                                        ...row,
                                                                                        attributeQuantity: selectedState
                                                                                    };
                                                                                }
                                                                                return row;
                                                                            })
                                                                        );
                                                                    }}
                                                                />
                                                            </Grid>
                                                        </Grid>
                                                    </TableCell>
                                                </TableRow>
                                                {attrow.rows.map(
                                                    (
                                                        row: { attributeId: any; attributeValue: any; values: any[] },
                                                        index: React.Key | null | undefined
                                                    ) => (
                                                        <TableRow key={index}>
                                                            <TableCell
                                                                style={{
                                                                    width: '45%',
                                                                    padding: '16px 12px 0px 16px',
                                                                    borderBottom: 'none'
                                                                }}
                                                            >
                                                                <FormControl fullWidth>
                                                                    <label
                                                                        htmlFor={`attribute-label-${index}`}
                                                                        style={{
                                                                            marginBottom: '6px',
                                                                            display: 'block',
                                                                            color: 'rgba(255, 255, 255, 0.75)'
                                                                        }}
                                                                    >
                                                                        Attribute Name
                                                                    </label>
                                                                    <InputLabel
                                                                        shrink={true}
                                                                        id={`attribute-label-${index}`}
                                                                        sx={{ display: 'none' }}
                                                                    >
                                                                        Attribute Name
                                                                    </InputLabel>
                                                                    <Select
                                                                        labelId={`attribute-label-${index}`}
                                                                        value={row.attributeId}
                                                                        onChange={(e) =>
                                                                            handleChangeAttribute(attindex, index, e.target.value as string)
                                                                        }
                                                                        MenuProps={{
                                                                            PaperProps: {
                                                                                sx: {
                                                                                    backgroundColor: '#1e2936',
                                                                                    color: 'rgba(255,255,255,0.5)'
                                                                                }
                                                                            }
                                                                        }}
                                                                    >
                                                                        <MenuItem value="">
                                                                            <em>Select...</em>
                                                                        </MenuItem>
                                                                        {attributes &&
                                                                            attributes.map((attr) => (
                                                                                <MenuItem key={attr.id} value={attr.id.toString()}>
                                                                                    {attr.attributeName}
                                                                                </MenuItem>
                                                                            ))}
                                                                    </Select>
                                                                </FormControl>
                                                            </TableCell>
                                                            <TableCell
                                                                style={{ width: '45%', padding: '16px 12px 0px 0px', borderBottom: 'none' }}
                                                            >
                                                                <FormControl fullWidth>
                                                                    <label
                                                                        htmlFor={`value-label-${index}`}
                                                                        style={{
                                                                            marginBottom: '6px',
                                                                            display: 'block',
                                                                            color: 'rgba(255, 255, 255, 0.75)'
                                                                        }}
                                                                    >
                                                                        Value
                                                                    </label>
                                                                    <InputLabel
                                                                        shrink={true}
                                                                        id={`value-label-${index}`}
                                                                        sx={{ display: 'none' }}
                                                                    >
                                                                        Value
                                                                    </InputLabel>

                                                                    <Select
                                                                        labelId={`value-label-${index}`}
                                                                        value={row.attributeValue}
                                                                        onChange={(e) =>
                                                                            handleChangeValue(attindex, index, e.target.value as string)
                                                                        }
                                                                        MenuProps={{
                                                                            PaperProps: {
                                                                                sx: {
                                                                                    backgroundColor: '#1e2936',
                                                                                    color: 'rgba(255,255,255,0.5)'
                                                                                }
                                                                            }
                                                                        }}
                                                                    >
                                                                        <MenuItem value="">
                                                                            <em>Select...</em>
                                                                        </MenuItem>
                                                                        {row.values?.map(
                                                                            (value: {
                                                                                id: React.Key | null | undefined;
                                                                                title:
                                                                                    | string
                                                                                    | number
                                                                                    | boolean
                                                                                    | React.ReactElement<
                                                                                          any,
                                                                                          string | React.JSXElementConstructor<any>
                                                                                      >
                                                                                    | Iterable<React.ReactNode>
                                                                                    | React.ReactPortal
                                                                                    | null
                                                                                    | undefined;
                                                                            }) => (
                                                                                <MenuItem key={value.id} value={value.id.toString()}>
                                                                                    {value.title}
                                                                                </MenuItem>
                                                                            )
                                                                        )}
                                                                    </Select>
                                                                    <FormHelperText sx={{ marginLeft: '0px' }}></FormHelperText>
                                                                </FormControl>
                                                            </TableCell>
                                                            <TableCell
                                                                style={{ width: '10%', padding: '16px 16px 0px 0px', borderBottom: 'none' }}
                                                            >
                                                                <Button
                                                                    sx={{ marginTop: '28px' }}
                                                                    onClick={() => handleRemoveRow(attindex, index)}
                                                                    variant="contained"
                                                                    color="error"
                                                                >
                                                                    <IconButton sx={{ padding: '0px', color: '#fff' }}>
                                                                        <DeleteOutlineOutlinedIcon />
                                                                    </IconButton>
                                                                </Button>
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                                )}
                                            </TableBody>
                                            <TableFooter>
                                                <TableRow>
                                                    <TableCell colSpan={4} align="right" sx={{ padding: '16px' }}>
                                                        <Button onClick={() => handleAddRow(attindex)} variant="contained" color="primary">
                                                            Add Row
                                                            <IconButton sx={{ padding: '0px 0px 0px 5px' }}>
                                                                <AddCircleOutline />
                                                            </IconButton>
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            </TableFooter>
                                        </Table>
                                    </TableContainer>
                                </Grid>
                            </Grid>
                        ))}
                        {attributeRows.length > 0 && (
                            <Box sx={{ pt: 2 }}>
                                <Button onClick={handleSaveAttribute} variant="contained" color="primary">
                                    Save Row
                                </Button>
                            </Box>
                        )}
                    </CardContent>
                </Card>
            </Box>
            <Box sx={{ mb: 2, mt: 2 }}>
                <Card>
                    <Box className="Mui-Button-Box" alignItems={'center'} justifyContent={'space-between'}>
                        <Typography>Product has variants</Typography>
                    </Box>
                    <CardContent>
                        <Grid container alignItems="flex-start" justifyContent="flex-start">
                            <Grid item xs={12}>
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>ID</TableCell>
                                                {attributeListHead &&
                                                    attributeListHead.map((value) => <TableCell>{value.attributeName}</TableCell>)}
                                                <TableCell>Price</TableCell>
                                                <TableCell>Quantity</TableCell>
                                                <TableCell>Action</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {attributeListContent &&
                                                attributeListContent?.map((contentValue, index) => (
                                                    <TableRow>
                                                        <TableCell>{index + 1}</TableCell>
                                                        {attributeListHead &&
                                                            attributeListHead.map((value) => (
                                                                <TableCell>{contentValue[value.attributeName]}</TableCell>
                                                            ))}
                                                        <TableCell>$ {contentValue.attributePrice}</TableCell>
                                                        <TableCell>{contentValue.attributeQuantity}</TableCell>
                                                        <TableCell>
                                                            <Button
                                                                className="edit_icon"
                                                                sx={{ p: 0, minWidth: '30px' }}
                                                                onClick={() => handleOpenVariations(contentValue.id)}
                                                                aria-label="theme logo"
                                                            >
                                                                <EditIcon />
                                                            </Button>
                                                            <Button
                                                                className="delete_icon"
                                                                sx={{ p: 0, minWidth: '30px' }}
                                                                onClick={() => handleDeleteVariations(contentValue.id, id)}
                                                                aria-label="theme logo"
                                                            >
                                                                <DeleteOutlineOutlinedIcon />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Box>
            {/* start of variations modal */}
            <Modal
                open={openVariations}
                onClose={handleCloseVariations}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <AttributeUpdateForm attId={attId} productId={id} />
                    <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.25)', p: 2, mt: 2, textAlign: 'right' }}>
                        <Button onClick={handleCloseVariations} variant="contained" sx={{ mr: 1 }}>
                            Close
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <Modal
                open={deleteVariations}
                onClose={handleCloseDeleteVariations}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={deletepoupstyle}>
                    Are You sure want to delete...
                    <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.25)', p: 2, mt: 2, textAlign: 'right' }}>
                        <Button onClick={() => attributeDeleteVariations(attId, id)} variant="contained" sx={{ mr: 1 }}>
                            Yes
                        </Button>
                        <Button onClick={handleCloseDeleteVariations} variant="contained" sx={{ mr: 1 }}>
                            Close
                        </Button>
                    </Box>
                </Box>
            </Modal>
            {/* end of variations modal */}
        </FormContainer>
    );
};

export default ProductAttributes;
