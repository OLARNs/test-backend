import { jwtService } from "../services/jwt.service.js";
import { userService } from "../services/user.service.js";
import { createError } from "../utils/create-error.js";

export const authenticate = async (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization) {
    createError(401, "Authorization is missing");
  }

  if (!authorization.startsWith("Bearer ")) {
    createError(401, "Invalid authorization scheme");
  }

  const token = authorization.split(" ")[1];

  try {
    const payload = jwtService.verify(token);
    const user = await userService.findById(Number(payload.sub));

    if (!user) {
      createError(401, "User not found");
    }

    const { password: _, ...userWithoutPassword } = user;
    req.user = userWithoutPassword;
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      createError(401, "Token expired");
    }
    if (err.name === "JsonWebTokenError") {
      createError(401, "Invalid token");
    }
    throw err;
  }

  next();
};
