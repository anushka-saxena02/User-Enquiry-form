const express =require('express');
const upload = require('../middleware/multer');
const { register, getUser, updateUser, deleteUser, readUser } = require('../controller/userContoller');

const route =express.Router();

route.post('/create' , upload.single('image'),register);
route.get('/read',getUser);
route.put('/update/:id' ,upload.single('image'),updateUser);
route.delete('/delete/:id',deleteUser);
route.get('/all' ,readUser)

module.exports=route;