import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import Post from "../db/models/post.js";
const router = Router();

interface PostBody {
  title: string;
  content: string;
  userId: number;
  image: string;
}

router.get(
  "/posts",
  auth,
  async (req: Request<unknown, unknown, PostBody>, res: Response) => {
    try {
      const posts = await Post.findAll();

      res.status(200).json(posts);
    } catch (error) {
      console.error("No posts", error);
      res.status(500).json("No posts");
    }
  },
);

router.post(
  "/posts",
  auth,
  async (req: Request<unknown, unknown, PostBody>, res: Response) => {
    try {
      const { id } = req.user!;
      const { title, content, image } = req.body;
      if (!id || !title || !content) {
        return res.status(400).json("All fields are required");
      }
      const post = await Post.create({ userId: id, title, content, image });

      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.get(
  "/posts/:id",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const postById = await Post.findByPk(id);
      if (!postById) {
        return res.status(404).json({ error: "No post" });
      }
      res.status(200).json(postById);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.delete(
  "/posts/:id",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const postById = await Post.findByPk(id);
      const { id: userId } = req.user!;
      if (!postById) {
        return res.status(404).json({ error: "No post" });
      }
      if (postById.userId !== userId) {
        return res.status(403).json({ error: "No authorization" });
      } else {
        await postById.destroy();
      }
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.patch(
  "/posts/:id",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const { id: userId } = req.user!;
      const { title, content, image } = req.body;
      const postById = await Post.findByPk(id);
      if (!postById) {
        return res.status(404).json({ error: "No post" });
      }
      if (postById.userId !== userId) {
        return res.status(403).json({ error: "No authorization" });
      } else {
        await postById.update({ title, content, image });
      }
      res.status(200).json(postById);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

export default router;
