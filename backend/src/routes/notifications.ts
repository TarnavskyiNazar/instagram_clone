import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import Notification from "../db/models/notification.js";

const router = Router();

router.get("/notifications", auth, async (req: Request, res: Response) => {
  try {
    const { id: recipientId } = req.user!;
    const notifications = await Notification.findAll({
      where: { recipientId },
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
