let express = require("express")
let mongoose = require("mongoose");
require("dotenv").config();
const route = require('./route/userRoute')
const cors=require('cors')

let app = express();
app.use(express.json())
app.use(cors());

app.use('/api/user',route)
app.use('/uploads',express.static('uploads'))




mongoose.connect(process.env.MONGODB_URL).then(()=>{
     console.log("mongoose are connected")
     app.listen(process.env.PORT,()=>{
        console.log("port is running :"+ process.env.PORT)
     })
})


