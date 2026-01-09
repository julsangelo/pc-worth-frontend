import { useToast } from "@/context/ToastContext";
import axiosClient from "@/lib/axios";
import { Product } from "@/lib/types";
import { addProductValidation } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import z from "zod";

type EditProductSchema = z.infer<typeof addProductValidation>;

export default function AddProductModalForm ({handleClose} : {handleClose: () => void}) {
    const {handleSubmit, register, formState: {errors}} = useForm<EditProductSchema>({
        resolver: zodResolver(addProductValidation),
    })
    const {showToast} = useToast();

    const handleEditProduct = async (data: EditProductSchema) => {
        try {
            const res = await axiosClient.post(`/products`, data);
            showToast('success', res.data.message);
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
        <form onSubmit={handleSubmit(handleEditProduct)} className="flex flex-col gap-4">
            <Stack spacing={2}>
                <div className="flex flex-col gap-1" >
                    <TextField
                        label="Name"
                        fullWidth
                        {...register('name')}
                        error={!!errors.name}
                    />
                    {errors.name && (
                        <Typography color="error" sx={{fontSize: '14px'}}>{errors.name.message}</Typography>
                    )}
                </div>
                <div className="flex flex-col gap-1" >
                    <TextField
                        label="Description"
                        fullWidth
                        error={!!errors.description}
                        {...register('description')}
                    />
                    {errors.description && (
                        <Typography color="error" sx={{fontSize: '14px'}}>{errors.description.message}</Typography>
                    )}
                </div>
                
                <div className="flex flex-col gap-1" >
                    <TextField
                        label="Price"
                        fullWidth
                        error={!!errors.price}
                        slotProps={{
                            input: {
                            startAdornment: <InputAdornment position="start">₱</InputAdornment>,
                            },
                        }}
                        {...register("price", {valueAsNumber: true})}
                    />
                    {errors.price && (
                        <Typography color="error" sx={{fontSize: '14px'}}>{errors.price.message}</Typography>
                    )}
                </div>
                <div className="flex flex-col gap-1" >
                    <TextField
                        label="Stock"
                        type="number"
                        fullWidth
                        error={!!errors.stock}
                        {...register('stock', {valueAsNumber: true})}
                    />
                    {errors.stock && (
                        <Typography color="error" sx={{fontSize: '14px'}}>{errors.stock.message}</Typography>
                    )}
                </div>
            </Stack>
            <div className="flex gap-2 justify-end">
                <Button variant="outlined" onClick={handleClose}>Cancel</Button>
                <Button variant="contained" type="submit">Add</Button>
            </div>
        </form>
    )
}