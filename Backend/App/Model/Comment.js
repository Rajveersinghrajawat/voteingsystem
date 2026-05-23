const mongoose = require('mongoose');


const CommentSchema = mongoose.Schema({

    Title: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post',
        required: true
    },

    User: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },

    massage: {
        type: String,
        required: true
    },
},
    {
        timestamps: true
    }

)

CommentModel = mongoose.model('comment', CommentSchema);

module.exports = { CommentModel };