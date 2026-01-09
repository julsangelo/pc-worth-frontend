import { useToast } from "@/context/ToastContext";
import axiosClient from "@/lib/axios";
import { Product } from "@/lib/types";
import { Box, Button, Modal } from "@mui/material";

export default function DeleteProductModal ({open, handleClose, product}: {open: boolean, handleClose: ()=> void, product: Product | null}) {
    const {showToast} = useToast();

    const handleDeleteProduct = async () => {
        try {
            const res = await axiosClient.delete(`/products/${product?.id}`);
            showToast('success', res.data.message)
            handleClose();
        } catch (error: any) {
            if (!error.response) {
                showToast('error', "Server error occurred")
            } else {
                showToast('error', error.response.data.message)
            }
        }
    }

    return (
        <Modal open={open} sx={{display: 'flex',
          p: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
            <Box sx={(theme) => ({
            position: 'relative',
            width: 450,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: theme.shadows[5],
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2
          })}>
                <div className="flex flex-col gap-2">
                    <h2 className="text-md font-bold">Are you sure you want to delete?</h2>
                    <h3 className="text-sm">You are about to delete the product {product?.name}.</h3>   
                </div>
                <div className="flex gap-2 justify-end">
                    <Button variant="outlined" onClick={handleClose}>Cancel</Button>
                    <Button variant="contained" color="error" onClick={() => handleDeleteProduct()}>Delete</Button>
                </div>
            </Box>
        </Modal>
    )
}