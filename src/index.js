import 'module-alias/register.js';
import app from './app.js';
import './database.js';

app.listen(4000);

console.log('Server listen on port', 4000);



 // "scripts": {
  //   "build": "babel src --out-dir build",
  //   "dev": "nodemon src/index.js --exec babel-node",
  //   "start": "node build/index.js"
  // },