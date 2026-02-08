import { registerStudent } from "../models/studentModel.js";

export const register = (req, res) => {
  const { name, email, rollNo } = req.body;

  if (!name || !email || !rollNo) {
    return res.status(400).json({ message: "All fields required" });
  }

  registerStudent(req.body, (err) => {
    if (err) {
      return res.status(500).json({ message: "Registration failed" });
    }
    res.json({ message: "Registration successful" });
  });
};
