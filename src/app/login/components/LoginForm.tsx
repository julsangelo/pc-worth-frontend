'use client';

import { loginValidation } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axiosClient from "@/lib/axios";
import Cookies from 'js-cookie';
import { useRouter } from "next/navigation";
import { useToast } from "@/context/ToastContext";

type LoginSchema = z.infer<typeof loginValidation>;

export default function LoginForm() {
    const {handleSubmit, register, formState: {errors}} = useForm<LoginSchema>({
        resolver: zodResolver(loginValidation)
    })
    const router = useRouter();
    const {showToast} = useToast();

    const onLoginSubmit = async (data: LoginSchema) => {
        try {
            const res = await axiosClient.post('/login', data);
            Cookies.set('access_token', res.data.token, {
                expires: 1,
                secure: true,
                sameSite: 'lax', 
            });
            showToast('success', res.data.message)
            router.push("/products")
        } catch (error: any) {
            if (!error.response) {
                showToast('error', "Server error occurred")
            } else {
                showToast('error', error.response.data.message)
            }
            
        }
    }

    return (
        <form onSubmit={handleSubmit(onLoginSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <TextField label="Email" variant="outlined" fullWidth {...register("email")} error={!!errors.email} />
                {errors.email && (
                    <Typography color="error" sx={{fontSize: '14px'}}>{errors.email.message}</Typography>
                )}
            </div>
            <div className="flex flex-col gap-1">
                <TextField label="Password" type="password" variant="outlined" fullWidth {...register("password")} error={!!errors.password} />
                {errors.password && (
                    <Typography color="error" sx={{fontSize: '14px'}}>{errors.password.message}</Typography>
                )}
            </div>
            <Button variant="contained" color="primary" fullWidth type="submit">
                Login
            </Button>
        </form>
    );
}