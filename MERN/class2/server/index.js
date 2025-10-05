const express = require('express');
const app = express();
// app.use(express.json()); // Middleware to parse JSON bodies


app.listen(8000, () => {
    console.log('Server is running on port 8000');
});

app.get('/', (req, res) => {
    res.send("Server is running");
})




// app.get('/ship', (req, res) => {
//     res.send('This is ship center');
// })


// app.get('/plane', (req, res)=> {
//     res.send('Plane is udd raha hai');
// })mm


let courses = [
    { id: 1, name: 'JavaScript Basics' },
    { id: 2, name: 'Node.js Fundamentals' },
    { id: 3, name: 'Express.js Essentials' }
];


app.get('/courses', (req, res) => {
    res.send(courses);
});

// this colan is very important for dynamic routing because if we remove it then it will become a route
// :id is kind of a variable
// so if we pass /courses/1 then it will return the first course
// if we pass /courses/2 then it will return the second course
// and so on

app.get('/courses/:id', (req, res) => {
    console.log(req.params.id);

    res.send(courses.find(course => course.id+"" === req.params.id));
})





app.post('/courses', (req, res) => {
    const newCourse = {
        id : 4,
        name : 'NODE JS COURSE'
    };

    courses.push(newCourse);
    res.send(courses);
})



// update the course

app.put('/courses/:id', (req, res) => {
    const course = courses[req.params.id - 1];

    if(!course){
        res.status(404).send('Course not found');
        return;
    }

    course.name = req.body.name;
    res.send(courses);
})



// difference between query and routes
// delete a course

