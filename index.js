
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

const productsRouter = require('./routes/products');

app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

app.use('/products', productsRouter);

app.get('/', (req, res) => {
    res.send('Welcome to Store Inventory API');
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
