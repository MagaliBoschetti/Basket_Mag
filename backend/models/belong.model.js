const mongoose = require('mongoose');

const belongSchema = mongoose.Schema(
    {
        fkFranchise: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "franchise"
        },
        fkArticle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "article"
        }
    }, {timestamps: {createdAt: true}}
)

module.exports = mongoose.model('belong', belongSchema)