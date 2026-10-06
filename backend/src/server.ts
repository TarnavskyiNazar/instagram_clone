import "dotenv/config";
import express from "express";
import sequelize from "./db/connection.js";
import authRouter from "./routes/auth.js";
import postRouter from "./routes/posts.js";
import likeRouter from "./routes/likes.js";
import commentRouter from "./routes/comments.js";
import followRouter from "./routes/follow.js";
import notificationRouter from "./routes/notifications.js";
import searchRouter from "./routes/search.js";
import cors from "cors";
import { setupAssociations } from "./db/associations.js";
const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(express.json());
app.use(cors());
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
app.use("/", postRouter);
app.use("/", likeRouter);
app.use("/", commentRouter);
app.use("/", followRouter);
app.use("/", notificationRouter);
app.use("/", searchRouter);
setupAssociations();
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully");
  } catch (error) {
    console.error(
      "Unable to connect to the database:",
      (error as Error).message,
    );
  }
});
