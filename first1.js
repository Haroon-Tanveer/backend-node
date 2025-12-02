const fs =require('fs');

fs.writeFile('newfileff', 'Hello, world!', (err) => {
        if (err) throw err;
        console.log('File written successfully!');
});