import { z } from "zod";

const testSchema = z.object({
    body: z.object({
        name: z
            .string()
            .min(2, "Name must contain at least 2 characters"),
    }),

    params: z.object({}),

    query: z.object({}),
});

export { testSchema };