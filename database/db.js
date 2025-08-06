const mongoose = require('mongoose');

const connectToDB = async()=>{
    try{
      await mongoose.connect('mongodb+srv://pavanrobba9848:pavanrobba9848@book-store-api.zsnoxcq.mongodb.net/?retryWrites=true&w=majority&appName=Book-Store-API');
      console.log('mongodb is connected successfully!');
    }
    catch(e){
        console.error("Mongodb connection failed:",e);
        process.exit(1)
    }
}

module.exports = connectToDB;