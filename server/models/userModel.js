const mongoose = require('mongoose')
const userSchema=new mongoose.Schema({
  name:{type:String,maxLength:25,required:true},
  gender:{type:String,required:true},
  dob:{type:Date,required:true},
  email:{type:String,required:true},
  mobile:{type:String},
  phone:{type:String},
  state:{type:String,required:true},
  city:{type:String,required:true},
  hobbies:{type:[String]},
  image:{type:String}
})

const userModal = mongoose.model("User",userSchema)
module.exports=userModal