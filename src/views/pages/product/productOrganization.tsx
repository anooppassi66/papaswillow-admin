import React, { useEffect, useState } from 'react';
import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, FormHelperText, Autocomplete, Checkbox } from '@mui/material';
import { useField, useFormikContext } from 'formik';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import { getProductListData } from 'api/services';
import { CheckBox, CheckBoxOutlineBlank } from '@mui/icons-material';

const ProductOrganization = () => {
    const [brandIdField, brandIdMeta] = useField('brandId');
    const [categoryIdField, categoryIdMeta] = useField('categories');
    const [brands, setBrands] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectCategories, setSelectCategories] = useState([]);
    // const [autocompleteOpen setIsAutocompleteOpen] = useState(true);
    const { setFieldValue } = useFormikContext();

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productbrands'
                });
                if (response.status === 200) {
                    setBrands(response.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch brands:', error);
            }
        };
        fetchBrands();
    }, []);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getProductListData({
                    parent_module: 'adminproduct',
                    module: 'productcategories'
                });
                if (response.status === 200) {
                    const updatedData = response.data.map((item: { id: any }) => ({
                        ...item,
                        categoryId: item.id
                    }));
                    const flattenedCategories = flattenCategories(createHierarchy(updatedData));
                    setCategories(flattenedCategories);
                }
            } catch (error) {
                console.error('Failed to fetch categories:', error);
            }
        };
        fetchCategories();
    }, []);

    // const createHierarchy = (data: any[]) => {
    //     const categoryMap = new Map();
    //     data.forEach((item) => {
    //         if (!categoryMap.has(item.parentId)) {
    //             categoryMap.set(item.parentId, []);
    //         }
    //         categoryMap.get(item.parentId).push(item);
    //     });

    //     const addChildren = (parentId: number) => {
    //         return (categoryMap.get(parentId) || []).map((item: { id: number }) => ({
    //             ...item,
    //             children: addChildren(item.id)
    //         }));
    //     };

    //     return addChildren(0); // Start from root (parentId = 0)
    // };

    const createHierarchy = (data: any[]) => {
        const categoryMap = new Map<number, any[]>();

        // Group categories by their parentId
        data.forEach((item) => {
            if (!categoryMap.has(item.parentId)) {
                categoryMap.set(item.parentId, []);
            }
            categoryMap.get(item.parentId)?.push(item);
        });

        const visited = new Set<number>(); // To track visited nodes and prevent infinite recursion

        const addChildren = (parentId: number): any[] => {
            if (visited.has(parentId)) return []; // Prevent infinite loops

            visited.add(parentId);
            return (categoryMap.get(parentId) || []).map((item) => ({
                ...item,
                children: addChildren(item.id)
            }));
        };

        return addChildren(0); // Start from root (parentId = 0)
    };

    const flattenCategories = (categories: any[], level = 0) => {
        let flattened: any[] = [];
        categories.forEach((category) => {
            flattened.push({ ...category, level }); // Add the level to the category
            if (category.children) {
                flattened = [...flattened, ...flattenCategories(category.children, level + 1)];
            }
        });
        return flattened;
    };

    useEffect(() => {
        const initialSelectedOptions = categoryIdField.value
            .map((tag: { categoryId: any }) => categories.find((option: any) => option.categoryId === tag.categoryId))
            .filter((option: undefined) => option !== undefined);
        setSelectCategories(initialSelectedOptions);
    }, [categoryIdField.value, categories]);

    return (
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
                    Organization
                </Typography>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <FormControl fullWidth error={Boolean(brandIdMeta.touched && brandIdMeta.error)}>
                                <label
                                    htmlFor="country-label"
                                    style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                >
                                    Brand
                                </label>
                                <Select
                                    labelId="brand-label"
                                    {...brandIdField}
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
                                    {brands &&
                                        brands.map((cat: any) => (
                                            <MenuItem key={cat.id} value={cat.id}>
                                                {cat.brandName}
                                            </MenuItem>
                                        ))}
                                </Select>
                                <FormHelperText sx={{ marginLeft: '0px' }}>
                                    {brandIdMeta.touched && brandIdMeta.error ? brandIdMeta.error : null}
                                </FormHelperText>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth error={Boolean(categoryIdMeta.touched && categoryIdMeta.error)}>
                                <label
                                    htmlFor="category-label"
                                    style={{ marginBottom: '6px', display: 'block', color: 'rgba(255, 255, 255, 0.75)' }}
                                >
                                    Category
                                </label>
                                <Autocomplete
                                    multiple
                                    options={categories}
                                    getOptionLabel={(category: any) => category.categoryName}
                                    value={selectCategories}
                                    onChange={(event, newValue) => {
                                        setSelectCategories(newValue);
                                        setFieldValue('categories', newValue);
                                        setIsAutocompleteOpen(false);
                                    }}
                                    isOptionEqualToValue={(option: any, value: any) => option.id === value.id}
                                    renderOption={(props, option, { selected }) => {
                                        // Moved the const inside the block and added return
                                        const isDisabled = option.children && option.children.length > 0;
                                        return (
                                            <li {...props}>
                                                <Checkbox
                                                    sx={{
                                                        padding: '0px',
                                                        marginLeft: '15px',
                                                        display: option.children.length > 0 ? 'none' : 'block' // Conditional display
                                                    }}
                                                    icon={<CheckBoxOutlineBlank fontSize="small" />}
                                                    checkedIcon={<CheckBox fontSize="small" />}
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                    disabled={isDisabled} // Disable the checkbox if it has children
                                                />
                                                <Typography sx={{ fontWeight: '600' }}>{option.categoryName}</Typography>
                                            </li>
                                        );
                                    }}
                                    renderInput={(params) => (
                                        <TextField
                                            sx={{ height: '80px', overflow: 'auto' }}
                                            {...params}
                                            variant="outlined"
                                            placeholder="Select categories"
                                            error={Boolean(categoryIdMeta.touched && categoryIdMeta.error)}
                                        />
                                    )}
                                />
                                <FormHelperText sx={{ marginLeft: '0px' }}>
                                    {categoryIdMeta.touched && categoryIdMeta.error ? categoryIdMeta.error : null}
                                </FormHelperText>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ProductOrganization;
