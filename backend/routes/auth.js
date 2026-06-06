const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed });
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
    );
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User not found" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Wrong password" });
    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
    );
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

module.exports = router;
