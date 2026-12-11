import "dotenv/config";

const env = {
    nodeEnv: process.env.NODE_ENV || "development",

    port: Number(process.env.PORT) || 5000,

    frontendUrl:
        process.env.FRONTEND_URL || "http://localhost:5173",

    database: {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT) || 5432,
        name: process.env.DB_NAME || "shopeasy",
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD,
    },

    jwt: {
        accessSecret: process.env.JWT_ACCESS_SECRET,
        refreshSecret: process.env.JWT_REFRESH_SECRET,
        accessExpiresIn:
            process.env.JWT_ACCESS_EXPIRES_IN || "15m",
        refreshExpiresIn:
            process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    },
};

export default env;