import "dotenv/config";
import express from "express";
import cors from "cors";

import sequelize from "./db/connection.js";
import { setupAssociations } from "./db/associations.js";

import authRouter from "./routes/auth.js";
import postRouter from "./routes/posts.js";
import likeRouter from "./routes/likes.js";
import commentRouter from "./routes/comments.js";
import followRouter from "./routes/follow.js";
import notificationRouter from "./routes/notifications.js";
import searchRouter from "./routes/search.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.FRONTEND_URL,
    ].filter((url): url is string => Boolean(url)),
  }),
);

app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await sequelize.authenticate();

    res.json({
      status: "ok",
      database: "connected",
    });
  } catch {
    res.status(503).json({
      status: "error",
      database: "disconnected",
    });
  }
});

app.use("/auth", authRouter);
app.use("/", postRouter);
app.use("/", likeRouter);
app.use("/", commentRouter);
app.use("/", followRouter);
app.use("/", notificationRouter);
app.use("/", searchRouter);

async function startServer() {
  try {
    setupAssociations();

    await sequelize.authenticate();

    console.log("Database connection established successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(
      "Unable to start the server:",
      (error as Error).message,
    );

    process.exit(1);
  }
}

void startServer();