import { z } from "zod";

const createProductSchema = z.object({
    body: z.object({
        categoryId: z.coerce
            .number()
            .int()
            .positive(),

        name: z
            .string()
            .trim()
            .min(2)
            .max(255),

        slug: z
            .string()
            .trim()
            .min(2)
            .max(255)
            .regex(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Invalid product slug"
            ),

        description: z
            .string()
            .trim()
            .max(5000)
            .optional(),

        brand: z
            .string()
            .trim()
            .max(150)
            .optional(),
    }),
});

const createVariantSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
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

        price: z.coerce.number().positive(),

        compareAtPrice: z.coerce.number().positive().optional(),

        attributes: z
            .record(z.string(), z.string())
            .default({}),
    }),
});


const productIdSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
    }),
});

export {
    createProductSchema,
    createVariantSchema,
    productIdSchema,
};