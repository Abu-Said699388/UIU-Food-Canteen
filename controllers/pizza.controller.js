const { Pizza } = require("../models/pizza.model");

exports.getAllPizzas = async (req , res, next)=>{
   try {
        const pizzas = await Pizza.find();
        res.status(200).json({
          pizzas
        })
   } catch (error) {
        next(error)
   }
}