import { z } from "zod";

const createInventorySchema = z.object({
    params: z.object({
        productVariantId: z.coerce.number().int().positive(),
    }),

    body: z.object({
        quantity: z.coerce
            .number()
            .int()
            .min(0),

        lowStockThreshold: z.coerce
            .number()
            .int()
            .min(0)
            .default(5),
    }),
});

const updateInventorySchema = z.object({
    params: z.object({
        productVariantId: z.coerce.number().int().positive(),
    }),

    body: z.object({
        quantity: z.coerce
            .number()
            .int()
            .min(0),

        lowStockThreshold: z.coerce
            .number()
            .int()
            .min(0)
            .default(5),
    }),
});

const productVariantIdSchema = z.object({
    params: z.object({
        productVariantId: z.coerce.number().int().positive(),
    }),
});

export {
    createInventorySchema,
    updateInventorySchema,
    productVariantIdSchema,
};