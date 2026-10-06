import { Request, Response, Router } from "express";
import { auth } from "../middleware/auth.js";
import User from "../db/models/user.js";
import { Op } from "sequelize";
import { ResultSetHeader } from "mysql2";

const router = Router();

router.get("/users/search", auth, async (req: Request, res: Response) => {
  try {
    const { text } = req.query;
    const user = await User.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${text}%` } },
          { username: { [Op.like]: `%${text}%` } },
        ],
      },
      attributes: { exclude: ["password"] },
    });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});
router.get(
  "/users/:id",
  auth,
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id, {
        attributes: { exclude: ["password"] },
      });
      if (!user) {
        return res.status(404).json({ error: "No User" });
      }
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong" });
    }
  },
);

export default router;
