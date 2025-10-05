import mongoose from 'mongoose';

export async function connectDatabase(URL){
    try {
        await mongoose.connect(URL);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
    
}



