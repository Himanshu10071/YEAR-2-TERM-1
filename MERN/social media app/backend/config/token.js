import jwt from "jsonwebtoken";

const generateToken = async (id) => {
  try {
    const token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: "15d",
    });
    return token;
  } catch (err) {
    console.log(err);
  }
};

export default generateToken;
