import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import  getCurrentUser, { editProfile }  from '../controllers/user.controller.js';
import { getProfile } from '../controllers/user.controller.js';
import { upload } from '../middlewares/multer.js';
const userRouter = express.Router();


userRouter.get('/current', isAuth, getCurrentUser);
userRouter.get('/profile/:userName', getProfile);
userRouter.post('/editProfile',isAuth, upload.single("profilePicture"), editProfile);

export default userRouter;





