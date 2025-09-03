const express = require('express');
const { showUsers, createUser, searchUser, deleteUser, updateUser } = require('../controllers/user.controller');

const route = express.Router();

route.get("/", searchUser );
route.get("/:id", searchUser );
route.post("/", createUser );
route.delete("/:id", deleteUser );
route.patch("/:id", updateUser );

module.exports = route;