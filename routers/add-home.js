const express = require('express');
const path = require('path');

const addhomerouter = express.Router();
addhomerouter.get('/become-a-host', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'become-host.html'));
});
addhomerouter.get('/add-home', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'add-home.html'));
});

module.exports = addhomerouter;