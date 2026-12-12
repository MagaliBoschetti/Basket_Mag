const mongoose = require('mongoose');

const glossaireSchema = mongoose.Schema(
    {
        letter: {
            type: String,
            required: true
        },
        term: {
            type: String,
            required: true
        },
        def: {
            type: String,
            required: true
        }
    }
)

module.exports = mongoose.model('Glossaire', glossaireSchema)