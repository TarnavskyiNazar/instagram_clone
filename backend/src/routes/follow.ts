import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import Follow from "../db/models/follow.js";
import { createNotification } from "../utils/notifications.js";
import Post from "../db/models/post.js";

const router = Router();

router.post("/users/:id/follow", auth, async (req: Request, res: Response) => {
  try {
    const { id: followingId } = req.params;
    const { id: followerId } = req.user!;
    if (Number(followerId) === Number(followingId)) {
      return res.status(400).json({ error: "You cant follow this person" });
    }
    const follow = await Follow.findOne({
      where: {
        followingId: Number(followingId),
        followerId: Number(followerId),
      },
    });
    if (follow) {
      await follow.destroy();
      return res.status(200).json({ followed: false });
    }
    await Follow.create({
      followingId: Number(followingId),
      followerId: Number(followerId),
    });
    await createNotification(Number(followingId), followerId, "follow");
    res.status(200).json({ followed: true });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get(
  "/users/:id/followers",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id: followingId } = req.params;
      const followers = await Follow.findAll({
        where: { followingId },
      });
      res.status(200).json(followers);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);
router.get(
  "/users/:id/following",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id: followerId } = req.params;
      const followers = await Follow.findAll({
        where: { followerId },
      });
      res.status(200).json(followers);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

router.get(
  "/users/:id/posts",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const usersPost = await Post.findAll({ where: { userId: id } });

      res.status(200).json(usersPost);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

export default router;
