const user = require("../model/userModel");
const jwt = require("jsonwebtoken");

exports.registerController = async (req, res) => {
  console.log("Inside Register Controller");
  const { username, email, password } = req.body;
  console.log(username, email, password);
  try {
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      res.status(404).json("Account aldready exists..Please login");
    } else {
      const newUser = new user({ username, email, password });
      await newUser.save();
      res.status(200).json(newUser);
    }
  } catch (error) {
    res.status(401).json(error);
  }
};

exports.loginController = async (req, res) => {
  console.log("Inside Login Cobntroller");
  const { email, password } = req.body;
  try {
    const existingUser = await user.findOne({ email, password });
    if (existingUser) {
      const token = jwt.sign(
        { userId: existingUser._id },
        process.env.JWT_PASSWORD
      );
      res.status(200).json({ existingUser, token });
    } else {
      res.status(404).json("Invalid Email/Password");
    }
  } catch (error) {
    res.status(401).json(error);
  }
};
