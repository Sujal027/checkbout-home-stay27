const express = require('express');
const path = require('path');
const {MongoClient} = require('mongodb');
const url  = "mongodb://localhost:27017";
const client = new MongoClient(url);
const userlogin = express.Router();
userlogin.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'login.html'));
});
userlogin.get('/sign-up', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'signup.html'));
});
userlogin.get('/welcome', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'welcome.html'));
});
userlogin.get('/become-a-host', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'become-host.html'));
});
userlogin.post('/sign-up' , async(req , res , next)=>{
 
  
  async function run(){
    try{
      await client.connect();
      const db = client.db('my-data');
      await db.collection('customers').insertOne({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
      });
      console.log('collection created');
    }
    catch(err){
        console.log(err);
      }
      finally{
        client.close();
    }
  }
  await run();
    res.redirect('/');
});
userlogin.post('/login' , async(req , res , next)=>{
 
  
  async function run(){
    try{
      await client.connect();
      const db = client.db('my-data');
     const user = await db.collection('customers').findOne({email : req.body.email , password : req.body.password});
     if(user){
     res.sendFile(path.join(__dirname, '..', 'views', 'welcome.html'));
     }
     else{
      res.send('<h1>Login failed</h1>');
     }
     }
    catch(err){
        console.log(err);
      }
      finally{
        client.close();
    }
  }
  await run();
  res.redirect('/welcome');

});
module.exports = userlogin;