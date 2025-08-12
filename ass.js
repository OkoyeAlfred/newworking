const express = require('express');
const goodsRoute = require('./routes/goodsRoute');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Grocery Store API');
});

app.use('/', goodsRoute);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
