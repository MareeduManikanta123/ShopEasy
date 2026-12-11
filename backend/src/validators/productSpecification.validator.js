import { z } from "zod";

const createProductSpecificationSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
    }),

    body: z.object({
        specificationName: z
            .string()
            .trim()
            .min(1)
            .max(150),  

        specificationValue: z
            .string()
            .trim()
            .min(1)
            .max(1000),

        displayOrder: z
            .coerce
            .number()
            .int()
            .min(0)
            .optional(),
    }),
});

const productIdSchema = z.object({
    params: z.object({
        productId: z.coerce.number().int().positive(),
    }),
});

export {
    createProductSpecificationSchema,
    productIdSchema,
};