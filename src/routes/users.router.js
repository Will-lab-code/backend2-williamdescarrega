import { Router } from "express";
import { UserModel } from "../models/user.model.js";
import { createHash } from "../utils/password.js";

const router = Router();

/**
 * POST /api/users
 * Crea usuario (password se guarda hasheada)
 */
router.post("/", async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    if (!first_name || !last_name || !email || age === undefined || !password) {
      return res.status(400).json({ status: "error", message: "Missing required fields" });
    }

    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(400).json({ status: "error", message: "Email already exists" });

    const user = await UserModel.create({
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
      cart: cart || undefined,
      role: role || undefined, // si no viene, default 'user'
    });

    return res.status(201).json({ status: "success", payload: { id: user._id } });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

/**
 * GET /api/users
 * Devuelve todos los usuarios (sin password)
 */
router.get("/", async (req, res) => {
  try {
    const users = await UserModel.find().select("-password").lean();
    return res.json({ status: "success", payload: users });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

/**
 * GET /api/users/:uid
 * Devuelve un usuario por id (sin password)
 */
router.get("/:uid", async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.uid).select("-password").lean();
    if (!user) return res.status(404).json({ status: "error", message: "User not found" });

    return res.json({ status: "success", payload: user });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

/**
 * PUT /api/users/:uid
 * Actualiza usuario (si viene password, se re-hashea)
 */
router.put("/:uid", async (req, res) => {
  try {
    const data = { ...req.body };

    // Si actualizan password, se guarda hasheada
    if (data.password) data.password = createHash(data.password);

    // Si intentan setear email a uno existente (opcional, pero recomendado)
    if (data.email) {
      const exists = await UserModel.findOne({ email: data.email, _id: { $ne: req.params.uid } });
      if (exists) return res.status(400).json({ status: "error", message: "Email already exists" });
    }

    const updated = await UserModel.findByIdAndUpdate(req.params.uid, data, { new: true })
      .select("-password")
      .lean();

    if (!updated) return res.status(404).json({ status: "error", message: "User not found" });

    return res.json({ status: "success", payload: updated });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

/**
 * DELETE /api/users/:uid
 * Elimina usuario
 */
router.delete("/:uid", async (req, res) => {
  try {
    const deleted = await UserModel.findByIdAndDelete(req.params.uid);
    if (!deleted) return res.status(404).json({ status: "error", message: "User not found" });

    return res.json({ status: "success", message: "User deleted" });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

export default router;
