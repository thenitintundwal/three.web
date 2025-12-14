const fs = require('fs');
// Explicitly point to the installed module to avoid resolution errors
const pdf = require('./node_modules/pdf-parse');

const dataBuffer = fs.readFileSync('three.web intro.pdf');

pdf(dataBuffer).then(function (data) {
    console.log(data.text);
}).catch(err => {
    console.error("Error reading PDF:", err);
});
