const express = require('express');
const app = express();





app.listen(8002, (req, res) => {
    console.log('Server is running');
});




app.get('/', (req, res) =>{
    console.log(req);
    res.send('Server is running');
})



app.get('/ship', (req, res) => {
    res.send('This is ship center');
    console.log(req);
    console.log(new Date());
});


app.get('/user', (req, res) => {
    res.send('This is user center');
    console.log(req);
    console.log(new Date());
});
