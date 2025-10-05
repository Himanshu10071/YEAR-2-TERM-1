// mongoose mai apan log ek schema banate hain
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 8005;
const cors = require('cors');

const multer = require("multer");
const pdfParse = require("pdf-parse");




app.use(express.json());
app.use(cors());
const upload = multer({ storage: multer.memoryStorage() });



// schema for user data
const schema = new mongoose.Schema({
    // require means that it is a mandatory field
    name: {
        type: String, 
        required: true
    },
    age: {
        type:Number
    },
    occupation: {
        type: String
    },
    sex: {
        type: String
    }
})

const userModal = mongoose.model('user', schema);
const password = 'ZBefJg876ATKijcH';
// 


// connection to mongo database
// mongoose.connect('mongodb://127.0.0.1:27017/learningDB')
//                mongodb+srv://himaanschouhan16:ZBefJg876ATKijcH@cluster0.bqjxaox.mongodb.net/class4
mongoose.connect(`mongodb+srv://himaanschouhan16:${password}@cluster0.bqjxaox.mongodb.net/practice`)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch((err) => {
            console.error('Error connecting to MongoDB:', err);
        });




app.listen(port, () => {
    console.log('Server is running on port 8005');
})



app.get('/api/allUsers', async (req, res) => {
    try{
        const data = await userModal.find()
        res.status(201).json(data);
    }
    catch(err){
        console.log(err);
    }
});



app.post('/api/submit', (req, res) => {
    const { name, occupation, age, sex } = req.body;
    res.status(201).send({ message: 'Form data received!' });


    // putting data into the database
    userModal.insertOne({
        name: name,
        age: age,
        occupation: occupation,
        sex: sex
    });
});


// parse PDF
app.post('/api/parsePDF', upload.single("file"), async (req, res) => {
    try{
        const data = await pdfParse(req.file.buffer);
        const extractedText = data.text;

        res.status(200).json(extractedText);
    }
    catch(err){
        res.status(500).json({ error: 'Failed to parse PDF' });
    }
    


})


app.get('/', (req, res) => {
    res.send("Server is running");
})




