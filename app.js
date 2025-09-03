const express = require('express');
const cors = require('cors');
const userRoute = require('./routes/user.route')
const pizzaRoute = require('./routes/pizza.route')
const app = express();
const morgan = require('morgan')

const pizzas = require('./Data/pizza.json')


require('./config/db');

app.use(morgan('dev'))

// const bodyParser = require('body-parser');
// app.use(urlencoded({ extended: true }))
app.use(express.json())

app.use(cors());

//app.use("/api/user", userRoute);
app.use("/api/pizza", pizzaRoute);

app.get("/", (req, res)=>{
    res.send({
        massage : "hellow food-app"
    })
})


// app.post("/pizza",
//     async (req, res) => {
//         try {
//             //delete all of users
//             await Pizza.deleteMany({})
    
//             //user insert
//             const pizzaData = await Pizza.insertMany(pizzas)
//             return res.status(200).send({
//                 success: true,
//                 pizzaData
//             })
//         } catch (error) {
//            console.log(error)
//         }
//     }
// )

app.use((req, res)=>{
    res.status(404).json({
        massage : "404 error"
    })
});


app.use((err, req, res, next)=>{
    res.status(400).json({
        massage : "Server error"
    })
});


module.exports = app;
