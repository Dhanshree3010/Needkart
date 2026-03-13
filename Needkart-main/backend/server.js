const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Qwerty@10",
  database: "needkart_db"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// 🔹 Donor Registration
app.post("/donor/register", (req, res) => {
  const { name, email, phone, address, password } = req.body;
  const sql = "INSERT INTO donors (name, email, phone, address, password) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, address, password], (err) => {
    if (err) return res.status(500).send("❌ Donor registration failed");
    res.send("✅ Donor registered successfully!");
  });
});

// 🔹 NGO Registration
app.post("/ngo/register", (req, res) => {
  const { name, email, phone, address, registration_no, password } = req.body;
  const sql = "INSERT INTO ngos (name, email, phone, address, registration_no, password) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, address, registration_no, password], (err) => {
    if (err) return res.status(500).send("❌ NGO registration failed");
    res.send("✅ NGO registered successfully!");
  });
});

// 🔹 Donor Login
app.post("/donor/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM donors WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).send("❌ Login failed");
    if (results.length > 0) res.send("✅ Donor login successful!");
    else res.status(401).send("Invalid donor credentials");
  });
});

// 🔹 NGO Login
app.post("/ngo/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM ngos WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).send("❌ Login failed");
    if (results.length > 0) res.send("✅ NGO login successful!");
    else res.status(401).send("Invalid NGO credentials");
  });
});

app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));
