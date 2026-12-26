
const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        subheading: {
            type: String,
            default: ''
        },

        content: {
            type: String,
            required: true
        },

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        category: {
            type: String,
            default: 'General'
        },

        tags: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Article = mongoose.model('Article', articleSchema);

module.exports = Article;

