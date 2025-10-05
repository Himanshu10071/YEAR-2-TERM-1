import uploadToCloudinary from "../config/cloudinary.js";
import  {User}  from "../models/user.model.js";

export default async function getCurrentUser(req, res) {
    const userId = req.userID;

    try{
        const user = await User.findById(userId).select('-password'); // it will select everything without password
        if(!user) return res.status(404).json({message: 'User not found'});
        res.status(200).json({ user });
    }
    catch(err){
        res.status(500).json({message: 'Internal server error'});
    }
}


export async function getProfile(req, res) {
    try{
        const userID = req.params.userName.split("_")[1]; // because my url is Himanshu_68c6c4514782c942464b9d72
        const user = await User.findById(userID).select('-password'); // it will select everything without password
        if(!user) return res.status(404).json({message: 'User not found'});
        res.status(200).json(user);
    }
    catch(err){
        res.status(500).json({message: 'Internal server error'});
    }
    
}


export async function editProfile(req, res) {
    try{
        const { userName, name, bio , userId } = req.body;

        // we also have to check if there exists any other user with the same userName
        // we cannot allow that because userName should be unique
        const existingUser = await User.findOne({ userName: userName });
        if(existingUser && existingUser._id != userId) return res.status(400).json({message: 'userName already exists'});

        

        let profilePicture;
        // we are checking the req part because we have saved the image in req by using multer
        if(req.file.path)  profilePicture = await uploadToCloudinary(req.file.path);
        console.log(req.file);

        const updatedUser = await User.findByIdAndUpdate(userId, { userName, name, bio , profilePicture }); // we have stored all the text data

        res.status(200).json(updatedUser);
    }
    catch(err){
        res.status(500).json({message: 'Error while editing profile in the server side'});
    }
}