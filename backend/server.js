import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./models/User.js";
import Report from "./models/Report.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON input

mongoose
  .connect("mongodb://127.0.0.1:27017/safeheaven")
  .then(() => console.log("MongoDB connected 🚀"))
  .catch((err) => console.log(err));

/* ---------- REGISTER ---------- */
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!email.endsWith("@gmail.com"))
    return res.json({ message: "Email must end with @gmail.com ❌" });

  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

  if (!regex.test(password))
    return res.json({
      message:
        "Password must have 1 Capital, 1 small, 1 number, 1 symbol, min 6 chars ❌",
    });

  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashed });
  await user.save();

  res.json({ message: "Registration successful 🎉" });
});

/* ---------- LOGIN ---------- */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) return res.json({ message: "User not found ❌" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.json({ message: "Wrong password ❌" });

  const token = jwt.sign({ id: user._id }, "secretKey123");
  res.json({ message: "Login Successful ✔", token });
});

/* ---------- REPORT ISSUE ---------- */
app.post("/report", async (req, res) => {
  const report = new Report({
    ...req.body,
    date: new Date().toLocaleString(),
  });
  app.get("/reports", async (req, res) => {
  const allReports = await Report.find();
  res.json(allReports);
});


  await report.save();
  res.json({ message: "Report submitted successfully ✔" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
