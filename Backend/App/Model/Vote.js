const mongoose = require('mongoose');


const VoteSchema = mongoose.Schema({

    Title: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post',
        require: true
    },

    User: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },

     VoteType: {
        type: String,
        enum: ['Like', 'Unlike'],
        default: 'Unlike'
    }

},
    {
        timestamps: true
    }

)

VoteModel = mongoose.model('vote', VoteSchema);

module.exports = { VoteModel };