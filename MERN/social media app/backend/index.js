import express from 'express';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database.js';
import signUpRouter  from './routes/signUp.route.js';
import signInRouter  from './routes/signIn.route.js';
import cors from 'cors';
import userRouter from './routes/user.route.js';
import cookieParser from 'cookie-parser';




const app = express();

app.use(cookieParser());
app.use(express.json());
dotenv.config();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

const port = 8111;


app.listen(port, () => {
    console.log('Server is running on port 8111');
});


app.get('/', (req, res) => {
    res.send('Hello from Express!');
});


connectDatabase(process.env.URL);



app.use('/signUp', signUpRouter);
app.use('/user', userRouter);
app.use('/signIn', signInRouter);


// JWT cookies 