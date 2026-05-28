import express from "express";

import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import chapterRoutes from "./routes/chapter.routes.js";
import progressRoutes from "./routes/progress.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chapters", chapterRoutes);
app.use("/api/progress", progressRoutes);

export default app;
