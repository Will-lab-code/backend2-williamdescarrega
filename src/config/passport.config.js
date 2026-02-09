import passport from "passport";
import local from "passport-local";
import jwt from "passport-jwt";

import { UserModel } from "../models/user.model.js";
import { createHash, isValidPassword } from "../utils/password.js";

const LocalStrategy = local.Strategy;
const JwtStrategy = jwt.Strategy;
const ExtractJwt = jwt.ExtractJwt;

/**
 * Extrae el JWT desde cookie (recomendado: httpOnly cookie)
 * Nombre de cookie configurable por env: JWT_COOKIE_NAME
 */
const cookieExtractor = (req) => {
  if (!req?.cookies) return null;
  return req.cookies[process.env.JWT_COOKIE_NAME];
};

export const initPassport = () => {
  /* =========================
     REGISTER (LocalStrategy)
  ========================= */
  passport.use(
    "register",
    new LocalStrategy(
      { usernameField: "email", passReqToCallback: true, session: false },
      async (req, email, password, done) => {
        try {
          const { first_name, last_name, age, role, cart } = req.body;

          // Validación mínima (podés expandir)
          if (!first_name || !last_name || !age || !password) {
            return done(null, false, { message: "Missing required fields" });
          }

          const exists = await UserModel.findOne({ email });
          if (exists) return done(null, false, { message: "Email already exists" });

          const newUser = await UserModel.create({
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
            role: role || undefined, // si no viene, toma default "user"
            cart: cart || undefined,
          });

          return done(null, newUser);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  /* =========================
     LOGIN (LocalStrategy)
  ========================= */
  passport.use(
    "login",
    new LocalStrategy(
      { usernameField: "email", session: false },
      async (email, password, done) => {
        try {
          const user = await UserModel.findOne({ email });
          if (!user) return done(null, false, { message: "Invalid credentials" });

          const ok = isValidPassword(password, user.password);
          if (!ok) return done(null, false, { message: "Invalid credentials" });

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  /* =========================
     CURRENT (JWT Strategy)
     - valida token
     - devuelve datos del usuario (sin password)
  ========================= */
  passport.use(
    "current",
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: process.env.JWT_SECRET,
      },
      async (jwtPayload, done) => {
        try {
          // Recomendación: buscar en DB por userId para asegurar existencia y datos frescos
          const user = await UserModel.findById(jwtPayload.userId).select("-password").lean();

          if (!user) return done(null, false, { message: "User not found" });

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );
};
