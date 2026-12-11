import { z } from "zod";

const createProductImageSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
    }),

    body: z.object({
        imageUrl: z
            .string()
            .trim()
            .url("Invalid image URL"),

        altText: z
            .string()
            .trim()
            .max(255)
            .optional(),

        displayOrder: z
            .coerce
            .number()
            .int()
            .min(0)
            .optional(),

        isPrimary: z
            .boolean()
            .optional(),
    }),
});

const productIdSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
    }),
});

export {
    createProductImageSchema,
    productIdSchema,
};