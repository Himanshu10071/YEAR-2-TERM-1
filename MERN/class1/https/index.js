const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {
    // res.end('Hello');
    let log = `${Date.now()}, ${req.url}\n`

    fs.appendFile('log.txt', log, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        } else {
            console.log('Log written successfully');
        }
    });

    //
    console.log(req.url)
    
})


server.listen(8000, () => {
    console.log('Server is running on port 8000');
})