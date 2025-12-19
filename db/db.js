const mongoose = require("mongoose");


const connectdb =  async () => {
    try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("connection successfully")
    } catch (error) {
        console.log("error==", error)
    }
}


module.exports = connectdb;