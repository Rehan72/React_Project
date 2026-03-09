import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import type { Role, JwtUser } from "../../../packages/shared/src/auth";

declare global {
  namespace Express {
    interface Request {
      user?: JwtUser;
    }
  }
}

export const authenticate =
  (roles?: Role[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.sendStatus(401);

    try {
      const user = verifyAccessToken(token);
      if (roles && user.role !== "SUPER_ADMIN" && !roles.includes(user.role)) {
        return res.sendStatus(403);
      }
      req.user = user;
      next();
    } catch {
      return res.sendStatus(401);
    }
  };
