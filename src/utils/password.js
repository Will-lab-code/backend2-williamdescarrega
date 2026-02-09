import bcrypt from "bcrypt";

// ✅ Consigna: usar bcrypt.hashSync
export const createHash = (plainPassword) => {
  return bcrypt.hashSync(plainPassword, bcrypt.genSaltSync(10));
};

export const isValidPassword = (plainPassword, hashedPassword) => {
  return bcrypt.compareSync(plainPassword, hashedPassword);
};
