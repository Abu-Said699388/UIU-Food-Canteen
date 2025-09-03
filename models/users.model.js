const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  
    name :{
        type : String,
        require : true
    },

    age :{
        type : Number,
        require : true
    },

    createdOn :{
        type : Date,
        default : Date.now
    }
});

exports.User = mongoose.model("User", userSchema );

