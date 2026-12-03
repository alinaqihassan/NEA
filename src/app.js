// adapted from https://www.w3schools.com/nodejs/nodejs_express.asp
const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/assets', express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.send('API Endpoint');
});

// app.all('*path', (req, res) => {
//   res.status(404).send('404 - Page not found');
// });

module.exports = app;