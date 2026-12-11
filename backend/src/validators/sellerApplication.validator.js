import { z } from "zod";

const sellerApplicationSchema = z.object({
    body: z.object({
        storeName: z
            .string()
            .trim()
            .min(2)
            .max(150),

        storeSlug: z
            .string()
            .trim()
            .min(2)
            .max(150)
            .regex(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Invalid store slug"
            ),
    }),
});

export {
    sellerApplicationSchema,
};