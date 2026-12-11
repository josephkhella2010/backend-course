import type { Request, Response, NextFunction } from "express";

const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization;

  console.log("TOKEN RECEIVED FROM POSTMAN:");
  console.log(token);

  if (!req.oidc.isAuthenticated()) {
    return res.status(401).json({
      message: "You are unauthorized. Please log in first."
    });
  }

  next();
};

export default checkAuth;
