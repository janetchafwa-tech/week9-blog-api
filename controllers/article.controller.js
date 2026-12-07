
const mongoose = require('mongoose');
const Joi = require('joi');

const Article = require('../models/article.model');
const User = require('../models/user.model');

// Joi validation schema
// Author is deliberately excluded because it comes from req.user
const articleSchema = Joi.object({
    title: Joi.string().min(5).required(),

    subheading: Joi.string().allow(''),

    content: Joi.string().min(20).required(),

    category: Joi.string().default('General'),

    tags: Joi.array().items(Joi.string()).default([])
});

// CHECK ARTICLE OWNERSHIP
const checkOwnership = (article, user) => {
    if (['editor', 'admin'].includes(user.role)) {
        return true;
    }

    return article.author &&
        article.author.toString() === user._id.toString();
};
// CREATE ARTICLE
const createArticle = async (req, res, next) => {
    try {
        const { error, value } = articleSchema.validate(
            req.body,
            { abortEarly: false, stripUnknown: true }
        );

        if (error) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: error.details.map(err => err.message)
            });
        }

        // Automatically assign the logged-in user as author
        const newArticle = new Article({
            ...value,
            author: req.user._id
        });

        await newArticle.save();

        return res.status(201).json({
            message: 'Article created successfully',
            data: newArticle
        });

    } catch (error) {
        next(error);
    }
};

// GET ALL ARTICLES
const getAllArticles = async (req, res, next) => {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1),
            100
        );

        const skip = (page - 1) * limit;

        const [articles, totalArticles] = await Promise.all([
            Article.find()
                .populate('author', 'name email')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            Article.countDocuments()
        ]);

        return res.status(200).json({
            message: 'Articles retrieved successfully',
            data: articles,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalArticles / limit),
                totalArticles: totalArticles,
                limit: limit
            }
        });

    } catch (error) {
        next(error);
    }
};

// GET ONE ARTICLE BY ID
const getArticleById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        const article = await Article.findById(id)
            .populate('author', 'name email');

        if (!article) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        return res.status(200).json({
            message: 'Article retrieved successfully',
            data: article
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE ARTICLE BY ID
const updateArticle = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Find the article
        const article = await Article.findById(id);

        if (!article) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        // Check ownership before updating
        if (!checkOwnership(article, req.user)) {
            return res.status(403).json({
                message: 'Access denied. You can only update your own articles.'
            });
        }

        // Validate updated data
        const { error, value } = articleSchema.validate(
            req.body,
            { abortEarly: false, stripUnknown: true }
        );

        if (error) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: error.details.map(err => err.message)
            });
        }

        // Update permitted fields only
        Object.assign(article, value);

        await article.save();

        return res.status(200).json({
            message: 'Article updated successfully',
            data: article
        });

    } catch (error) {
        next(error);
    }
};

// DELETE ARTICLE BY ID
const deleteArticle = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Find the article
        const article = await Article.findById(id);

        if (!article) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        // Check ownership before deleting
        if (!checkOwnership(article, req.user)) {
            return res.status(403).json({
                message: 'Access denied. You can only delete your own articles.'
            });
        }

        await article.deleteOne();

        return res.status(200).json({
            message: 'Article deleted successfully',
            data: article
        });

    } catch (error) {
        next(error);
    }
};

// SEARCH ARTICLES BY KEYWORD
const searchArticles = async (req, res, next) => {
    try {
        const keyword = req.query.keyword?.trim();

        if (!keyword) {
            return res.status(400).json({
                message: 'Please provide a search keyword'
            });
        }

        // Escape special regular-expression characters
        const safeKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const searchRegex = new RegExp(safeKeyword, 'i');

        // Find users whose names match the search
        const matchingUsers = await User.find({
            name: searchRegex
        }).select('_id');

        const matchingUserIds = matchingUsers.map(user => user._id);

        const articles = await Article.find({
            $or: [
                { title: searchRegex },
                { subheading: searchRegex },
                { content: searchRegex },
                { category: searchRegex },
                { tags: searchRegex },
                { author: { $in: matchingUserIds } }
            ]
        })
        .populate('author', 'name email')
        .sort({ createdAt: -1 });

        return res.status(200).json({
            message: 'Articles matching your search retrieved successfully',
            keyword,
            totalResults: articles.length,
            data: articles
        });

    } catch (error) {
        next(error);
    }
};

// EXPORT FUNCTIONS
module.exports = {
    createArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
};
