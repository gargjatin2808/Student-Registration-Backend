import { db } from "../config/db.js";

export const registerStudent = (student, callback) => {
  const sql =
    "INSERT INTO students (name, email, roll_no) VALUES (?, ?, ?)";
  db.query(sql, [student.name, student.email, student.rollNo], callback);
};
