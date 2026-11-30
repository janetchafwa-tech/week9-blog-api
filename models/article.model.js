const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        minlength: 5,
        trim: true
    },

    subheading: {
        type: String,
        trim: true
    },

    content: {
        type: String,
        required: true,
        minlength: 20,
        trim: true
    },

    author: {
        type: String,
        default: 'Guest',
        trim: true
    },

    category: {
        type: String,
        default: 'General',
        trim: true
    },

    tags: {
        type: [String],
        default: []
    }

}, {
    timestamps: true
});

const Article = mongoose.model('Article', articleSchema);

module.exports = Article;