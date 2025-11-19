import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../database/models/user.model";
import { IExtendedRequest } from "./type";

class Middleware {
  static isLoggedIn(req: IExtendedRequest, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader && authHeader 

      if (!token) {
        return res.status(401).json({ message: "Please provide token" });
      }

      jwt.verify(token, process.env.JWT_SECRET || "thisissecret", async (error, result: any) => {
        if (error) {
          return res.status(403).json({ message: "Token invalid" });
        }

        const userData = await User.findByPk(result.id, {
          attributes: ["id", "currentInstituteNumber"],
        });

        if (!userData) {
          return res.status(403).json({ message: "No user with that id, invalid token" });
        }

        req.user = userData;
        next();
      });
    } catch (err) {
      return res.status(500).json({ message: "Authentication error", error: err });
    }
  }

  static restrictTo(req: Request, res: Response, next: NextFunction) {
    next();
  }
}

export default Middleware;
