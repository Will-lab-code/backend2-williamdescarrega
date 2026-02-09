import { Router } from "express";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";

const router = Router();

/**
 * POST /api/sessions/register
 * Body: { first_name, last_name, email, age, password }
 */
router.post("/register", (req, res, next) => {
  passport.authenticate("register", { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(400).json({
        status: "error",
        message: info?.message || "Register failed",
      });
    }

    return res.status(201).json({
      status: "success",
      payload: { id: user._id, email: user.email },
    });
  })(req, res, next);
});

/**
 * POST /api/sessions/login
 * Body: { email, password }
 * Set-Cookie: authToken=<jwt>
 */
router.post("/login", (req, res, next) => {
  passport.authenticate("login", { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({
        status: "error",
        message: info?.message || "Login failed",
      });
    }

    const token = generateToken(user);

    res.cookie(process.env.JWT_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      // secure: true, // activar en producción con HTTPS
      maxAge: 60 * 60 * 1000, // 1h
    });

    return res.json({ status: "success", message: "Logged in" });
  })(req, res, next);
});

/**
 * GET /api/sessions/current
 * Requiere cookie con JWT válido
 */
router.get(
  "/current",
  passport.authenticate("current", { session: false }),
  (req, res) => {
    return res.json({ status: "success", payload: req.user });
  }
);

/**
 * POST /api/sessions/logout (opcional, suma prolijidad)
 * Limpia cookie del token
 */
router.post("/logout", (req, res) => {
  res.clearCookie(process.env.JWT_COOKIE_NAME);
  return res.json({ status: "success", message: "Logged out" });
});

export default router;
