import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import Like from "../db/models/like.js";
import Post from "../db/models/post.js";
import { createNotification } from "../utils/notifications.js";

const router = Router();

router.get(
  "/posts/:id/likes",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const likes = await Like.findAll({ where: { postId: id } });
      res.status(200).json(likes);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.post(
  "/posts/:id/like",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id: postId } = req.params!;
      const { id: userId } = req.user!;

      const post = await Post.findByPk(Number(postId));
      if (!post) {
        return res.status(404).json({ error: "No Post" });
      }
      const findLike = await Like.findOne({
        where: { postId: Number(postId), userId },
      });
      if (findLike) {
        await findLike.destroy();
        return res.status(200).json({ liked: false });
      }
      await Like.create({ postId: Number(postId), userId });
      await createNotification(post.userId, userId, "like", Number(postId));
      res.status(200).json({ liked: true });
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

export default router;
