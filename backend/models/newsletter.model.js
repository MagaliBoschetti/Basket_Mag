const mongoose = require('mongoose');

const newsletterSchema = mongoose.Schema(
    {
        email: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            default: Date.now
        },
        content: {
            type: String,
            required: true
        }
        
    }, {timestamps: {createdAt: true}}
)

module.exports = mongoose.model('newsletter', newsletterSchema)