import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true,
    },

    age: { type: Number, required: true, min: 0 },

    // password debe guardarse como hash (bcrypt)
    password: { type: String, required: true },

    // referencia a Carts (ojo con el nombre del modelo de tu carrito)
    cart: { type: mongoose.Schema.Types.ObjectId, ref: "Carts" },

    role: { type: String, default: "user" },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model("Users", userSchema);
