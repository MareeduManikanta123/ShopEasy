import { z } from "zod";

const createVariantSchema = z.object({
    params: z.object({
        productId: z.coerce
            .number()
            .int()
            .positive(),
    }),

    body: z.object({
        sku: z
            .string()
            .trim()
            .min(2)
            .max(100)
            .regex(
                /^[A-Za-z0-9_-]+$/,
                "SKU can contain letters, numbers, hyphens and underscores only"
            ),

        price: z.coerce
            .number()
            .positive(),

        compareAtPrice: z.coerce
            .number()
            .positive()
            .optional(),

        attributes: z
            .record(z.string(), z.string())
            .default({}),
    }),
});

const productIdSchema = z.object({
    params: z.object({
        productId: z.coerce
            .number()
            .int()
            .positive(),
    }),
});

export {
    createVariantSchema,
    productIdSchema,
};