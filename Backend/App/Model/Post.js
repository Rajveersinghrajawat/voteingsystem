let mongoose = require('mongoose');

let PostScheema = mongoose.Schema({

    Title: {
        type: String,
        require: [true, "Please Enter You Name"]
    },

    Description: {
        type: String
    },

    User : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user'
    },

    Status: {
        type: Boolean,
        default: true
    }

},

    {
        timestamps: true
    }


)

PostModel = mongoose.model('post', PostScheema);

module.exports = { PostModel };