const userModal = require("../models/userModel")
const path =require('path')
const fs=require('fs')

const register=async(req,res)=>{
  try{
   const{name,gender, dob ,email,mobile,phone,state,city,hobbies}=req.body
   const imageName=req.file ? req.file.filename:"";
   if(name.length>25)
    return res.status(400).json({message:"charcter length is 25" ,success:false})
  const newUser =await userModal.create({name,gender,dob,email,mobile,
    phone,state,city,hobbies ,image:imageName})
    res.status(201).json({message:"userRegisterd Successfully" , newUser,  success:true})
  }catch(err){
   res.status(500).json({message:err.message,success:false})
  }
}
const getUser=async(req,res)=>{
  try{
  const search =req.query.search||"";
  const users =await userModal.find({$or:[{name:{$regex:search,$options:'i'}},
    {email:{$regex:search,$options:'i'}}
  ]})
  res.status(201).json({users,success:true})
}catch(err){
 res.status(500).json({message:err.message,success:false})
}
}
const readUser =async (req,res)=>{
    try{
    const user = await userModal.find().sort({createdAt:-1})
    res.status(200).json({success:true ,data:user});

    }catch(err){
    res.status(500).json({suceess :false,error:err.message})
    }
}

const updateUser=async(req ,res)=>{
  try{
    let user= await userModal.findById(req.params.id);
    if(!user){
        return res.status(404).json({success:false , messages:"user is not exist"})
    }
            const updateData=req.body 
        if(req.file){
            if(user.image){
                const oldPath=path.join(__dirname,'../uplods',user.image)
                if(fs.existsSync(oldPath))
                    fs.unlinkSync(oldPath)
                   }
            updateData.image=req.file.filename;
          }
        user=await userModal.findByIdAndUpdate(req.params.id,updateData,{new:true})
        res.status(200).json({success:true,message:"user is updated",data:user})
      }catch(err){
     res.status(400).json({success:false,message:err.message})
    }
  }
const deleteUser=async(req,res)=>{
  try{
          const user= await userModal.findById(req.params.id);
          if(!user){
        return res.status(404).json({sucess:false , messages:"user is not exists"})
    }
    if(user.image){
        const imagePath =path.join(__dirname,'../uploads/',user.image);
        if(fs.existsSync(imagePath)){
            fs.unlinkSync(imagePath);
        }
    }
    await userModal.findByIdAndDelete(req.params.id);
       res.status(200).json({success:true,message:"user is deleted" , })

  }catch(err){
   res.status(500).json({success:false,message:err.message})

  }
}

module.exports={register,getUser,updateUser,deleteUser,readUser};