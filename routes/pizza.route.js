const express = require('express');
const { getAllPizzas } = require('../controllers/pizza.controller');

const pizzaRoute = express.Router();

pizzaRoute.get("/getAllpizzas", getAllPizzas);

module.exports = pizzaRoute;