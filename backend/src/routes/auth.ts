import { Router, type Request, type Response } from "express";
import User from "../db/models/user.js";
import { auth } from "../middleware/auth.js";
import { signToken } from "../utils/jwt.js";

const router = Router();

interface RegisterBody {
  name?: string;
  email?: string;
  password?: string;
}

interface LoginBody {
  email?: string;
  password?: string;
}

router.post(
  "/register",
  async (req: Request<unknown, unknown, RegisterBody>, res: Response) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "name, email и password обязательны" });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res
        .status(409)
        .json({ error: "Пользователь с таким email уже существует" });
    }

    const user = await User.create({ name, email, password });
    const { password: _, ...safe } = user.toJSON();

    res.status(201).json({
      user: safe,
      token: signToken({ id: user.id, email: user.email }),
    });
  },
);

router.post(
  "/login",
  async (req: Request<unknown, unknown, LoginBody>, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "email и password обязательны" });
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    const { password: _, ...safe } = user.toJSON();

    res.json({
      user: safe,
      token: signToken({ id: user.id, email: user.email }),
    });
  },
);

router.get("/me", auth, async (req: Request, res: Response) => {
  const user = await User.findByPk(req.user!.id, {
    attributes: { exclude: ["password"] },
  });

  if (!user) {
    return res.status(404).json({ error: "Пользователь не найден" });
  }

  res.json(user);
});
router.patch("/me", auth, async (req: Request, res: Response) => {
  try {
    const { username, website, about, avatar } = req.body;
    const { id } = req.user!;
    const userById = await User.findByPk(id, {
      attributes: { exclude: ["password"] },
    });
    if (!userById) {
      return res.status(404).json({ error: "No User" });
    }

    const updateMe = await userById.update({
      username,
      website,
      about,
      avatar,
    });

    res.status(200).json(updateMe);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
