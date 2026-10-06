import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import Comment from "../db/models/comment.js";
import Post from "../db/models/post.js";
import { createNotification } from "../utils/notifications.js";
const router = Router();

router.get(
  "/posts/:id/comments",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const comments = await Comment.findAll({ where: { postId: id } });

      res.status(200).json(comments);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.post(
  "/posts/:id/comments",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id: postId } = req.params;
      const { id: userId } = req.user!;
      const { content } = req.body;
      const post = await Post.findByPk(Number(postId));
      if (!post) {
        return res.status(404).json({ error: "No post" });
      }
      if (!content) {
        return res.status(400).json({ error: "No content" });
      }
      const comment = await Comment.create({
        postId: Number(postId),
        userId,
        content,
      });
      await createNotification(post.userId, userId, "comment", Number(postId));
      res.status(200).json(comment);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.delete(
  "/comments/:id",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const { id: userId } = req.user!;
      const commentById = await Comment.findByPk(id);
      if (!commentById) {
        return res.status(404).json({ error: "No comment" });
      }
      if (commentById.userId !== userId) {
        return res.status(403).json({ error: "No Autorization" });
      } else {
        await commentById.destroy();
      }
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

export default router;
