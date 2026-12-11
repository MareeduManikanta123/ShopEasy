const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });

        if (!result.success) {
            return res.status(422).json({
                success: false,
                message: "Validation failed",
                error: {
                    code: "VALIDATION_ERROR",
                    details: result.error.issues,
                },
            });
        }

        req.body = result.data.body;

        req.validated = {
            params: result.data.params,
            query: result.data.query,
        };

        next();
    };
};

export default validate;