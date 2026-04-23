const moment = require('moment');

// current date
console.log("Current date:", moment().format());

// past date
const pastDate = moment("1976-11-26");

// difference
const years = moment().diff(pastDate, 'years');

console.log("Years since Nov 26, 1976:", years);