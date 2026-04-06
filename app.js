//importing modules
const express= require('express');
const path = require('path');
const userlogin = require('./routers/userlogin');
const homerouter = require('./routers/home');
const addhomerouter = require('./routers/add-home');
const verificationRouter = require('./routers/verification');
const exploreRouters = require('./routers/explore');

//creating srever
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//middlewares
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(homerouter);
app.use(userlogin);
app.use(addhomerouter);
app.use(verificationRouter);
app.use(exploreRouters);
//starting server
app.listen(2007 , ()=>{
console.log('server listening at http://localhost:2007');
});