const mongoose = require('mongoose');

const articleSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        resume: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        },
        picture: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        },
        franchise : [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'franchise'
            }
        ], 
        likes: {
            type: [String],
            default: []
        }
    }, {timestamps: {createdAt: true}}
)

module.exports = mongoose.model('Article', articleSchema)