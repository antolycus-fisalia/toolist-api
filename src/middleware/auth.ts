import { createMiddleware } from "hono/factory";
import { jwt } from "hono/jwt";
import { HTTPException } from "hono/http-exception";
import { config } from "../lib/config";

export type AuthVariables = {
  jwtPayload: {
    sub?: string;
    exp?: number;
  };
  userId: string;
};

const verifyToken = jwt({
  secret: config.JWT_SECRET,
  alg: "HS256",
});

export const authMiddleware = createMiddleware<{
  Variables: AuthVariables;
}>(async (c, next) => {
  return verifyToken(c, async () => {
    const userId = c.get("jwtPayload").sub;

    if (typeof userId !== "string" || userId.length === 0) {
      throw new HTTPException(401, {
        message: "Invalid token",
      });
    }

    c.set("userId", userId);

    await next();
  });
});
