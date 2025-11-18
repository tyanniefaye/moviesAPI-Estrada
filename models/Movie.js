const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema({
    userId: { 
        type: String
    },
    comment: {
        type: String
    },
    datePosted: {
        type: Date,
        default: Date.now
    }
});


const movieSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    title: {
        type: String
    },

    director: {
        type: String
    },

    year: {
        type: Number
    },

    description: {
        type: String
    },

    genre: {
        type: String
    },

    comments: [commentSchema]
});


module.exports = mongoose.model('Movie', movieSchema);