const fileSystem = require('fs');



//  read a file

let data = fileSystem.readFileSync('t1.txt')


console.log(data+"")




//  read a file asynchronously
// if you just copy the path by clicking on the file in VS Code, it will give you a path like this: C:\Users\himanshu\OneDrive\Desktop\YEAR 2\Year-2 Term-1\MERN\class1\t2.txt
//  SEE CLEARLY THAT THE PATH IS NOT IN THE CORRECT FORMAT FOR NODE.JS
//  you need to change the backslashes to forward slashes or use double backslashes

// fileSystem.readFile('C:/Users/himanshu/OneDrive/Desktop/YEAR 2/Year-2 Term-1/MERN/class1/t2.txt', (err, data) => {
//     if(err) console.log(err);
//     else console.log(data+"");
// })




// explore 3 more methods 
// 1 writeFile, WriteFileSync
// 2 appendFile, appendFileSync
// 3 unlink, unlinkSync





// writeFile //  writeFileSync
// writeFile can also create a file if it does not exist, or overwrite it if it does exist

fileSystem.writeFile('t2.txt', "It is my writing in the file.", (err, data) => {
    if(err) console.log(err);
    else console.log("Work DOne");
})


// console.log(data2+"")





































