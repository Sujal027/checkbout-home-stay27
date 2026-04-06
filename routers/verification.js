const express =  require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const {MongoClient} = require('mongodb');
const url  = "mongodb://localhost:27017";
const client = new MongoClient(url);
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth :{
    user: 'thenightmare1227@gmail.com',
    pass: 'ioww kedi ulvu xymx'
  }
  
});
pass = 0;
hostName =' ';phoneNumber=' ';
location =' ';whatsappNumber=' ';
address =' ';expectedPrice=0;
email =' ';
const verificationRouter = express.Router();
verificationRouter.post('/verification',  async (req, res) => {
  pass = Math.floor(1000 + Math.random() * 9000);
  hostName = req.body.hostName;
  location = req.body.location;
  address = req.body.address;
  email = req.body.email;
  phoneNumber = req.body.phoneNumber;
  whatsappNumber = req.body.whatsappNumber;
  expectedPrice = req.body.expectedPrice;

  await transporter.sendMail({
    from : 'thenightmare1227@gmail.com',
    to :  req.body.email,
    subject :'host request confirmation',
    text :`you otp is ${pass}`

  })
  res.sendFile(path.join(__dirname, '..', 'views', 'verification.html'));
});
verificationRouter.post('/verification-otp-check',  async(req, res) => {
  const otp = req.body.otp;
  if(otp == pass){
    await client.connect();
    const db = client.db('my-data');
    await db.collection('stays').insertOne({
        hostName: hostName,
        location : location,
        address : address,
        email : email,
        phoneNumber : phoneNumber,
        whatsappNumber : whatsappNumber,
        expectedPrice : expectedPrice

    });
    res.redirect('/welcome');
  }
  else {
    res.send('<h1>Invalid OTP</h1><br><p>Please try again</p><br><a href="/add-home">Try again</a>');
  }
});
module.exports = verificationRouter;