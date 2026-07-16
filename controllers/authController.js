// User authentication controller
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
// User registration functionality
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    console.log("Register Body:", req.body);
    console.log("User Saved:", user);

    res.status(201).json({
      message: "User Registered Successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// JWT login functionality
// Login
// User login with JWT authentication
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log("Email received:", email);

      const user = await User.findOne({ email });

           console.log("User found:", user);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
  console.error("LOGIN ERROR:");
  console.error(error);

  res.status(500).json({
    message: error.message,
  });
}
};
