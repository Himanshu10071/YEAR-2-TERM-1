import jwt from 'jsonwebtoken';

async function isAuth(req, res, next) {
    const token = req.cookies.token;


    if(!token) return res.status(401).json({message: 'No token provided'});

    try{
        const userData = jwt.verify(token, process.env.JWT_SECRET);
        req.userID = userData.id;
        next();
    }
    catch(err){
        res.status(500).json({message: 'Error while verifying token'});
    }
}

export default isAuth;