import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";

import { initPassport } from "./config/passport.config.js";
import usersRouter from "./routes/users.router.js";
import sessionsRouter from "./routes/sessions.router.js";
console.log("sessionsRouter type:", typeof sessionsRouter);


const app = express();

/* =========================
   MIDDLEWARES GLOBALES
========================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* =========================
   PASSPORT
========================= */
initPassport();
app.use(passport.initialize());

/* =========================
   ROUTES
========================= */
app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);

/* =========================
   HEALTH CHECK (opcional)
========================= */
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
