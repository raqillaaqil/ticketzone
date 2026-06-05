const passwordHash = require('password-hash');
const hash = passwordHash.generate('admin123');
console.log(hash);