const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

// Secret key for JWT
const JWT_SECRET = "my_secret_jwt_key_123";

// Demo users
const users = [
  {
    id: 1,
    username: "admin",
    password: bcrypt.hashSync("admin123", 10),
    role: "admin"
  },
  {
    id: 2,
    username: "student",
    password: bcrypt.hashSync("student123", 10),
    role: "student"
  }
];

// ==============================
// LOGIN API
// ==============================

app.post("/api/login", async (req, res) => {

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required"
    });
  }

  // Find user
  const user = users.find(
    (u) => u.username === username
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password"
    });
  }

  // Check password
  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid username or password"
    });
  }

  // Generate JWT
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );

  res.json({
    message: "Login successful",
    token: token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  });
});

// ==============================
// JWT AUTHENTICATION MIDDLEWARE
// ==============================

function authenticateToken(req, res, next) {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. Token required."
    });
  }

  const token = authHeader.split(" ")[1];

  try {

    const decoded = jwt.verify(
      token,
      JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(403).json({
      message: "Invalid or expired token"
    });
  }
}

// ==============================
// PROTECTED PROFILE API
// ==============================

app.get(
  "/api/profile",
  authenticateToken,
  (req, res) => {

    res.json({
      message: "You accessed a protected resource!",
      user: req.user
    });

  }
);

// ==============================
// ADMIN ONLY API
// ==============================

app.get(
  "/api/admin",
  authenticateToken,
  (req, res) => {

    if (req.user.role !== "admin") {

      return res.status(403).json({
        message: "Admin access required"
      });

    }

    res.json({
      message: "Welcome Admin!",
      user: req.user
    });

  }
);

// ==============================
// START SERVER
// ==============================

const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );

});