import express from "express";
import apiRouter from "./routes/index.js";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import securityMiddleware from "./middlewares/security.middleware.js";

const app = express();

app.use(securityMiddleware);
   
app.use(express.json({ limit: "1mb" }));

app.use("/api", apiRouter);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;