import { z } from "zod";

const createCategorySchema = z.object({
    body: z.object({
        name: z.string().trim().min(2).max(150),

        slug: z
            .string()
            .trim()
            .min(2)
            .max(150)
            .regex(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Slug must contain lowercase letters, numbers and hyphens only"
            ),

        parentId: z.coerce
            .number()
            .int()
            .positive()
            .nullable()
            .optional(),
    }),
});

const categoryIdSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive(),
    }),
});

export {
    createCategorySchema,
    categoryIdSchema,
};