import express from "express";
import authController from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const response = await authController.register(req.body);
    res.status(response.status).json({ data: response.data, message: response.message });
  } catch (error) {
    res.status(500).json({ data: null, message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const response = await authController.login(email, password);
    if (response.status === 200 && response.data?.token) {
      res.cookie("token", response.data.token, {
        httpOnly: true,
        maxAge: 8 * 60 * 60 * 1000,
      });
    }
    res.status(response.status).json({ data: response.data, message: response.message });
  } catch (error) {
    res.status(500).json({ data: null, message: error.message });
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/vistas/login");
});

export default router;
