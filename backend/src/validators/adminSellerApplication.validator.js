import { z } from "zod";

const sellerApplicationIdSchema = z.object({
    params: z.object({
        id: z.coerce
            .number()
            .int()
            .positive(),
    }),
});

export {
    sellerApplicationIdSchema,
};