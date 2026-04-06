const express = require('express');
const {MongoClient} = require('mongodb');
const url  = "mongodb://localhost:27017";
const exploreRouters = express.Router();
const client = new MongoClient(url);
exploreRouters.get('/explore-stays', async (req, res) => {
  try {
    await client.connect();
    const db = client.db('my-data');
    const data = await db.collection('stays').find({}).toArray();
    return res.render('explore-stays', { data });
  } catch (err) {
    console.log(err);
    return res.status(500).send('Unable to load stays right now.');
  }
});

module.exports = exploreRouters;