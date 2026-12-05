// adapted from https://www.w3schools.com/nodejs/nodejs_express.asp
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('API Endpoint');
});

module.exports = router;