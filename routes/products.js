
const express = require('express');

const router = express.Router();

let products = [
    {
        id: 1,
        name: 'Peak Milk',
        price: 2500,
        category: 'drinks',
        quantity: 20,
        available: true
    },
    {
        id: 2,
        name: 'Golden Penny Spaghetti',
        price: 1800,
        category: 'food',
        quantity: 30,
        available: true
    },
    {
        id: 3,
        name: 'Coca-Cola',
        price: 500,
        category: 'drinks',
        quantity: 0,
        available: false
    },
    {
        id: 4,
        name: 'Mama Gold Rice',
        price: 7500,
        category: 'food',
        quantity: 15,
        available: true
    }
];

router.get('/', (req, res) => {
    const { category, available } = req.query;

    let filteredProducts = [...products];

    if (category) {
        filteredProducts = filteredProducts.filter(
            product =>
                product.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (available !== undefined) {
        if (available !== 'true' && available !== 'false') {
            return res.status(400).json({
                message: 'Available must be true or false'
            });
        }

        const isAvailable = available === 'true';

        filteredProducts = filteredProducts.filter(
            product => product.available === isAvailable
        );
    }

    res.json(filteredProducts);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.json(product);
});

router.post('/', (req, res) => {
    const { name, price, category, quantity } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        price === undefined ||
        price === null
    ) {
        return res.status(400).json({
            message: 'Product name and price are required'
        });
    }

    const newPrice = Number(price);
    const newQuantity = quantity === undefined ? 0 : Number(quantity);

    if (!Number.isFinite(newPrice) || newPrice < 0) {
        return res.status(400).json({
            message: 'Enter a valid price'
        });
    }

    if (
        !Number.isInteger(newQuantity) ||
        newQuantity < 0
    ) {
        return res.status(400).json({
            message: 'Enter a valid quantity'
        });
    }

    const newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(product => product.id)) + 1
            : 1,
        name: name.trim(),
        price: newPrice,
        category: category || 'general',
        quantity: newQuantity,
        available: newQuantity > 0
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product added successfully',
        product: newProduct
    });
});

router.put('/:id', (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(
        product => product.id === id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price, category, quantity, available } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof category !== 'string' ||
        !category.trim() ||
        price === undefined ||
        quantity === undefined ||
        typeof available !== 'boolean'
    ) {
        return res.status(400).json({
            message: 'All product fields are required'
        });
    }

    const newPrice = Number(price);
    const newQuantity = Number(quantity);

    if (
        !Number.isFinite(newPrice) ||
        newPrice < 0 ||
        !Number.isInteger(newQuantity) ||
        newQuantity < 0
    ) {
        return res.status(400).json({
            message: 'Invalid price or quantity'
        });
    }

    products[productIndex] = {
        id: id,
        name: name.trim(),
        price: newPrice,
        category: category.trim(),
        quantity: newQuantity,
        available: available
    };

    res.status(200).json({
        message: 'Product updated successfully',
        product: products[productIndex]
    });
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const productIndex = products.findIndex(
        product => product.id === id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});

router.patch('/:id/availability', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    product.available = !product.available;

    res.status(200).json({
        message: 'Product availability updated successfully',
        product: product
    });
});

module.exports = router;
