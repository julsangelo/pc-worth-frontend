import { Product } from "@/lib/types";
import { Box, Modal } from "@mui/material";
import EditProductModalForm from "./EditProductModalForm";

export default function EditProductModal ({open, handleClose, product}: {open: boolean, handleClose: ()=> void, product: Product | null}) {
    return (
        <Modal open={open} sx={{display: 'flex',
          p: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
            <Box sx={(theme) => ({
            position: 'relative',
            width: 600,
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: theme.shadows[5],
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: 2
          })}>
                <div className="flex flex-col gap-2">
                    <h2 className="text-md font-bold">Editting product</h2>
                    <EditProductModalForm product={product} handleClose={handleClose}/>
                </div>
            </Box>
        </Modal>
    )
}