const mongoose = require('mongoose');
const uniqueValidator = require('mongoose-unique-validator').default;

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            minLength: 3,
            maxLength: 20,
            required: [true, "Le nom est obligatoire"]
        },
        firstName: {
            type: String,
            trim: true,
            required: [true, "Le prénom est obligatoire"]
        },
        pseudo: {
            type: String,
            trim: true,
            required: [true, "Le pseudo est obligatoire"]
        },
        email: {
            type: String,
            trim: true,
            lowercase: true, // FORCE EMAIL EN MINUSCULE
            required: [true, "L'adresse email est obligatoire"],
            // unique: true // valeur unique du mail repris avec la const existingEmail dans le controller
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        verificationToken: {
            type: String,
        },
        resetToken: {
            type: String,
        },
        resetTokenExpire: {
            type: Date,
        },
        isActive: {
            type: Boolean,
            default: true
        },
        password: {
            type: String,
            minLength: 12,
            required: [true, "Le mot de passe est obligatoire"]
        },
        isSubscribe: {
            type: Boolean,
            default: false
        }
    }, 
    { 
        timestamps: true, // Génère automatiquement 'createdAt' ET 'updatedAt'
        // Retire les champs sensibles de toutes les réponses JSON de l'API
        toJSON: {
            transform: (doc, ret) => {
                delete ret.password;
                delete ret.verificationToken;
                delete ret.resetToken;
                delete ret.resetTokenExpire;
                return ret;
            }
        }
    }
);

// PLUGIN ERREUR POUR VALEUR UNIQUE
userSchema.plugin(uniqueValidator, { message: 'L\'{PATH} est déjà utilisé.' });

module.exports = mongoose.model('users', userSchema)