const mongoose = require('mongoose');

const receivedSchema = mongoose.Schema(
    {
        fkUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        },
        fkNewsletter: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Newsletter"
        }
    }, {timestamps: {createdAt: true}}
)

module.exports = mongoose.model('received', receivedSchema)