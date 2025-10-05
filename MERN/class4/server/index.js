const { connectDb } = require('./DBconnection.js');
require('dotenv').config();
const productRoute = require('./routes/productRoute.js')
const express = require('express');
const app = express();
app.use(express.json());



app.listen(8001, () => {
    console.log('Server is running on port 8001');
})

app.get('/', (req, res) => {
    res.send("Server is running");  
})

app.use('/api', productRoute);

connectDb(process.env.dbURL)


