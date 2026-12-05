// adapted from https://www.w3schools.com/nodejs/nodejs_express.asp
const express = require('express');
const path = require('path');
const apiRouter = require('./routes/api.js');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', express.static(path.join(__dirname, 'public')));
app.use('/api', apiRouter)

// app.all('*path', (req, res) => {
//   res.status(404).send('404 - Page not found');
// });

module.exports = app;