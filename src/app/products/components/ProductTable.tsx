'use client';
import axiosClient from "@/lib/axios";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import Cookies from 'js-cookie';
import { GridColDef } from "@mui/x-data-grid";
import { Box, Button, Stack } from "@mui/material";
import { Product } from "@/lib/types";
import DeleteProductModal from "./DeleteProductModal";
import EditProductModal from "./EditProductModal";
import AddProductModal from "./AddProductModal";

export default function ProductTable () {
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [openEditProductModal, setOpenEditProductModal] = useState(false);
    const [openDeleteProductModal, setOpenDeleteProductModal] = useState(false);
    const [openAddProductModal, setOpenAddProductModal] = useState(false);
    const [token, setToken] = useState(Cookies.get('access_token') || '');

    const columns: GridColDef[] = [
        {field: 'id', headerName: 'ID', width: 100},
        {field: 'name', headerName: 'Name', width: 200},
        {field: 'description', headerName: 'Description', width: 500, sortable: false},
        {field: 'price', headerName: 'Price', width: 200},
        {field: 'stock', headerName: 'Stock', width: 200},
        {
            field: 'actions',
            headerName: 'Actions',
            width: 200,
            sortable: false,
            filterable: false,
            renderCell: (params) => {
                const handleEdit = () => {
                    setOpenEditProductModal(true);
                    setSelectedProduct(params.row);
                };

                const handleDelete = () => {
                    setOpenDeleteProductModal(true);
                    setSelectedProduct(params.row);
                };

                return (
                    <Stack direction="row" spacing={1} paddingBlock={1}>
                        <Button variant="outlined" color="primary" size="small" onClick={handleEdit}>
                            Edit
                        </Button>
                        <Button variant="outlined" color="error" size="small" onClick={handleDelete}>
                            Delete
                        </Button>
                    </Stack>
                );
            },
        },
    ]

    useEffect(() => {
        setToken(Cookies.get('access_token') || '');
        console.log('hello')
    }, []);

    useEffect(()=> {
        const fetchProducts = async () => {
        const token = Cookies.get('access_token');
            if (!token) return;

        try {
            const res = await axiosClient.get('/products');
            setProducts(res.data.data);
        } catch (err) {
            console.error(err);
        }
        };

        fetchProducts();
    }, [token, selectedProduct, openAddProductModal])

    return (
        <div className="flex flex-col gap-10 m-auto items-end w-fit py-20 px-5">
            <Button variant="contained" className="w-fit self-end" onClick={()=> setOpenAddProductModal(true)}>Add product</Button>
            <DataGrid rows={products} columns={columns} pageSizeOptions={[7]} sx={{width: 'fit-content'}} disableRowSelectionOnClick/>
            <DeleteProductModal open={openDeleteProductModal} handleClose={() => { setOpenDeleteProductModal(false); setSelectedProduct(null)}} product={selectedProduct}/>
            <EditProductModal open={openEditProductModal} handleClose={() => { setOpenEditProductModal(false); setSelectedProduct(null)}} product={selectedProduct}/>
            <AddProductModal open={openAddProductModal} handleClose={() => { setOpenAddProductModal(false)}}/>
        </div>
    )
}