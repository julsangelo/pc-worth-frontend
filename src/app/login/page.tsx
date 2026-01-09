import { Box, Paper, Typography } from "@mui/material";
import LoginForm from "./components/LoginForm";

export default async function LoginPage() {
    return(
        <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <Paper elevation={3} sx={{ padding: 3, maxWidth: 400, width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }} >
                <div>
                    <Typography sx={{fontWeight: 'bold'}}>Product Management</Typography>
                </div>
                <LoginForm/>
            </Paper>
        </Box>
    )
}