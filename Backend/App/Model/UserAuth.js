const mongoose = require('mongoose');


const UserScheema = mongoose.Schema({

    UserName: {
        type: String,
        require: true
    },

    UserEmail: {
        type: String,
        require: true
    },

    UserPassword: {
        type: String,
        require: true
    },

    UserPhone: {
        type: Number,
        require: true
    }

},
    {
        timestamps: true
    }

)

UserModel = mongoose.model('user', UserScheema);

module.exports = { UserModel };