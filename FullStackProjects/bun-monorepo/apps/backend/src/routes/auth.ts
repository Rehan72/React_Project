import { Router } from "express";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} from "../utils/jwt";
import type { Role } from "../../../packages/shared/src/auth";

const router = Router();

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    // Demo credentials
    if (email === "superadmin@test.com" && password === "super123") {
      const user = {
        id: "0",
        email,
        role: "SUPER_ADMIN" as Role
      };

      const accessToken = signAccessToken(user);
      const refreshToken = signRefreshToken(user);

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false // true in production (https)
      });

      res.json({ accessToken, role: user.role });
    } else if (email === "admin@test.com" && password === "admin123") {
      const user = {
        id: "1",
        email,
        role: "ADMIN" as Role
      };

      const accessToken = signAccessToken(user);
      const refreshToken = signRefreshToken(user);

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false // true in production (https)
      });

      res.json({ accessToken, role: user.role });
    } else if (email && password) {
     // For demo, allow any other email/password combination as USER
     const user = {
       id: "2",
       email,
       role: "USER" as Role
     };

     const accessToken = signAccessToken(user);
     const refreshToken = signRefreshToken(user);

     res.cookie("refreshToken", refreshToken, {
       httpOnly: true,
       sameSite: "lax",
       secure: false // true in production (https)
     });

     res.json({ accessToken, role: user.role });
   } else {
     res.status(400).json({ message: "Invalid credentials" });
   }
 });

router.post("/signup", (req, res) => {
   const { userName, email, password, fullName, phone, company } = req.body;

   // In a real app, you would validate and save to database
   // For demo purposes, just return success
   const user = {
     id: Date.now().toString(),
     userName,
     email,
     fullName,
     phone,
     company,
     role: "USER" as Role
   };

   const accessToken = signAccessToken(user);
   const refreshToken = signRefreshToken(user);

   res.cookie("refreshToken", refreshToken, {
     httpOnly: true,
     sameSite: "lax",
     secure: false // true in production (https)
   });

   res.json({ accessToken, role: user.role, user });
 });

export default router;
