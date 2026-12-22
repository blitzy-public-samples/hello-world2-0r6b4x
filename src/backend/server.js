const express = require('express');
const app = express();
app.disable('x-powered-by');
app.get('/', (req, res) => res.send('Hello world'));
app.get('/good-evening', (req, res) => res.send('Good evening'));
app.get('/build', (req, res) => res.send('This is build 5.13'));
module.exports = app;
if (require.main === module) app.listen(process.env.PORT || 3001);
