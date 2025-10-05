const mongoose = require('mongoose');

async function connectDb(dbURL) {

    try {
        await mongoose.connect(dbURL);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
    

}


module.exports = {connectDb}

