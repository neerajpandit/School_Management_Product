import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express"; // ⬅️ New Import
import swaggerSpecs from "../src/config/swaggerConfig.js"; // ⬅️ New Import
import setupLogger from "./utils/logger.js";

import userRouter from "./routes/userRoute.js"

import {
  EXPRESS_JSON_LIMIT,
  EXPRESS_URLENCODED_LIMIT,
  __dirname,

} from "./config/constants.js";
import { ENV } from "./config/envConfig.js";

dotenv.config();
const app = express();

// Logger
const logger = setupLogger(app);


// Trust proxy
app.set("trust proxy", 1);

// CORS
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ENV.CORS_ORIGIN.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-CSRF-Token",
      "x-signature",
    ],
    credentials: true,
  })
);

// Parsers
app.use(express.json({ limit: EXPRESS_JSON_LIMIT }));
app.use(
  express.urlencoded({ extended: true, limit: EXPRESS_URLENCODED_LIMIT })
);
app.use(cookieParser());



// Static Files
app.use("/images", express.static(path.join(__dirname, "public", "images")));
app.use("/logs", express.static(path.join(__dirname, "public", "logs")));



// Routes
app.get("/api/v1/", (_, res) =>
  res.json({ message: "Welcome to the Node.js server!" })
);

app.use("/api/v1/users", userRouter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));


// 404 Handler
app.use((_, res) => res.status(404).send("<h1>404! Page not found</h1>"));

export { app };
