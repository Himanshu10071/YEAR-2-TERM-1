import multer from "multer";
           
// diakStorage is your fileStorage
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, './public'); // specify the destination folder
    },
    filename: (req, file, callback) => {
        callback(null, file.originalname); // specify the file name
    }
})

// we will export this multer as a middleware or a storage

export const upload = multer({ storage });





