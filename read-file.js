const fs = require('fs');

// First, let's create hello.txt if it doesn't exist
fs.writeFileSync('hello.txt', 'Hello from hello.txt file!');

// Now read and display its content
fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});