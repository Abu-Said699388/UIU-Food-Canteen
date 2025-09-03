
const User = require('../models/users.model');
const {v4 : uuid} = require('uuid');

//exports.showUsers = async (req , res)=>{
//    try {
//         const users = await User.find();
//         res.status(200).json({
//             users
//         })
//    } catch (error) {
//          res.status(500).send(error.message)
//    }
// }

// exports.searchUser = async (req , res)=>{
//     try {
//         const user = await User.findOne({id : req.params.id});
//          res.status(200).json({
//              user
//          })
//     } catch (error) {
//           res.status(500).send(error.message)
//     }
//  }

// exports.createUser = async (req , res)=>{

//     try {
//         const newUser = new User({
//             id : uuid(),
//             name : req.body.name,
//             age : Number(req.body.age)
//         })
//         await newUser.save();
//         res.status(200).json({newUser})
//     } catch (error) {
//         res.status(500).send(error.message)
//     }
 
// }

// exports.updateUser = async (req , res)=>{

//     try {
//         const user = await User.findOne({id : req.params.id})
//         user.name = req.body.name;
//         user.age = Number(req.body.age);

//         await user.save();
//         res.status(200).json({user})
//     } catch (error) {
//         res.status(500).send(error.message)
//     }
 
// }

// exports.deleteUser = async (req , res)=>{
//     try {
//          await User.deleteOne({id : req.params.id});
//          res.status(200).json({
//              message : "User has been deleted"
//          })
//     } catch (error) {
//           res.status(500).send(error.message)
//     }
// }

exports.showUsers = async (req, res)=>{
  try {
    const users = await User.find();
    res.status(200).json({
     users
    })
  } catch (error) {
    console.log(error);
  }
}

exports.searchUser = async (req, res)=>{
  try {
    const user = await User.findOne({id : req.params.id});
    res.status(200).json({
        user
    })
  } catch (error) {
    console.log(error);
  }
}

exports.createUser = async (req, res)=>{
    try {
        const newUser = new User({
            id : uuid(),
            name : req.body.name,
            age : Number(req.body.age)
    
        })
        await newUser.save();
        res.status(200).json({
            newUser
        })
    } catch (error) {
        console.log(error);
    }
}

exports.updateUser = async (req, res)=>{
    try {
        const user = await User.findOne({id: req.params.id});
        user.name = req.body.name;
        user.age = Number(req.body.age);
    
        await user.save();
        res.status(200).json({
            user
        })
    } catch (error) {
        console.log(error); 
    }
}

exports.deleteUser = async (req, res)=>{
   try {
    await User.deleteOne({id: req.params.id});
    res.status(200).json({
        "message" : "User Delete Successfully"
    })
   } catch (error) {
    console.log(error); 
   }
}