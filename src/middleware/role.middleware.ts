import { Request, Response, NextFunction } from "express";

export const allowRoles = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // TEMP: mock user (will come later via JWT)
      const user = {
        role: req.headers["role"], // from header
      };

      if (!user.role || !allowedRoles.includes(user.role as string)) {
        return res.status(403).json({
          message: "Access denied",
        });
      }

      next();
    } catch {
      res.status(500).json({ message: "Authorization error" });
    }
  };
};