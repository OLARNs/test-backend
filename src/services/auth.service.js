import { hashService } from "./hash.service.js";
import { jwtService } from "./jwt.service.js";
import { userService } from "./user.service.js";
import { createError } from "../utils/create-error.js";

export const authService = {};

authService.register = async (input) => {
  const hash = await hashService.hash(input.password);
  await userService.create({ email: input.email, passwordHash: hash });
};

authService.login = async (email, password) => {
  const user = await userService.findByEmail(email);
  if (!user) {
    createError(401, "Invalid email or password");
  }

  const isMatch = await hashService.compare(password, user.passwordHash);
  if (!isMatch) {
    createError(401, "Invalid email or password");
  }

  const access_token = jwtService.sign({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  const { passwordHash: _, ...userWithoutPassword } = user;
  return { access_token, user: userWithoutPassword };
};
