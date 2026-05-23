const mongoose = require('mongoose');

const Conneaction = async () =>{

    try{
       await mongoose.connect(process.env.MongoDb);
        console.log("Db Conneact");
    }

    catch(error){
        console.log(error);
    }

}

module.exports = {Conneaction};