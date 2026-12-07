const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongoDb connected succesfully")
    }catch(error){
        console.error("mongoDb is not connected :", error.message)
    }
}

module.exports = connectDb