import { v2 as cloudinary } from "cloudinary";

async function uploadToCloudinary(file) {
  cloudinary.config({
    cloud_name: process.env.cloud_NAME,
    api_key: process.env.cloud_API_KEY,
    api_secret: process.env.cloud_API_SECRET,
  });
  try {
    const res = await cloudinary.uploader.upload(file, {
      resource_type: "auto", // "image", "raw", "auto", "video", "audio"
    });
    return res.secure_url;
  } catch (err) {
    console.log(err);
  }
}


export default uploadToCloudinary;