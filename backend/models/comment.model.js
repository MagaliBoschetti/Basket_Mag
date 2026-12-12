const mongoose = require('mongoose');

const commentSchema = mongoose.Schema(
    {
        content: {
            type: String,
            required: false
        },
        fkUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users"
        },
        fkArticle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Article"
        }
    }, {timestamps: {createdAt: true}}
)

module.exports = mongoose.model('comment', commentSchema)