import generateToken from "../config/token.js";
import { User } from "../models/user.model.js";

export async function signUp(req, res) {
  try {
    const { name, userName, email, password } = req.body;

    // check if all fields are provided
    if (!name || !userName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check if userName or email already exists
    const existingUser = await User.findOne({ $or: [{ userName }, { email }] });

    if (existingUser) res.status(400).json({ message: "User already exists" });

    // create new user and then saving it to database
    const newUser = await User.insertOne({
      name: name,
      userName: userName,
      email: email,
      password: password,
    });

    const token = await generateToken(newUser._id);
    // const newUser = new User({name, userName, email, password});
    // await newUser.save();
    res.status(201).json({ message: "User created successfully" });
    console.log("User created successfully");
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function signIn(req, res) {
  try {
    const { userName, password } = req.body;

    const user = await User.findOne({ $and: [{ userName }, { password }] });

    if (!user) return res.status(400).json({ message: "User does not exist" });

    const token = await generateToken(user._id);
    res.cookie("token", token, {
      httpOnly: true, // our token will be accessesd only by the web server or http protocols
      sameSite: true, // to prevent CSRF (Cross-Site Request Forgery) attacks
      maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
    });

    res.status(201).json(user);
    console.log("User signed in successfully");
  } catch (err) {
    res.status(500).json({ message: "Error while signing in" });
  }
}
