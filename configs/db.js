const mongoose = require('mongoose')

const dbConnect = async()=>{
    try{
       await mongoose.connect(process.env.DB)
    }catch(e){
        console.error(e)
    }
}
module.exports = dbConnect