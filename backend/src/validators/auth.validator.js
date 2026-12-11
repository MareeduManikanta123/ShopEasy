import { z } from "zod";

const registerSchema = z.object({
    body: z.object({
        firstName: z.string().trim().min(2).max(100),
        lastName: z.string().trim().min(2).max(100),
        email: z.string().trim().email().max(255),
        password: z.string().min(8).max(100),
        phone: z.string().trim().max(20).optional(),
    }),
});

const loginSchema = z.object({
    body: z.object({
        email: z.string().trim().email().max(255),
        password: z.string().min(1).max(100),
    }),
});

const refreshSchema = z.object({
    body: z.object({
        refreshToken: z.string().min(1),
    }),
});

const logoutSchema = z.object({
    body: z.object({
        refreshToken: z.string().min(1),
    }),
});

export {
    registerSchema,
    loginSchema,
    refreshSchema,
    logoutSchema,
};