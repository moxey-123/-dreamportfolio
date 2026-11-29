require('dotenv').config();

const cloudinary = require('./config/cloudinary');

console.log('Cloudinary configuration:');

const config = cloudinary.config();

console.log('Cloud name:', !!config.cloud_name);
console.log('API key:', !!config.api_key);
console.log('API secret:', !!config.api_secret);

cloudinary.api.ping()
    .then((result) => {
        console.log('Connection successful!');
        console.log(result);
    })
    .catch((error) => {
        console.log('Connection failed!');
        console.dir(error, { depth: 5 });
    });
