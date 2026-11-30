const mongoose = require('mongoose');
const Joi = require('joi');
const Article = require('../models/article.model');

// Joi validation schema
const articleSchema = Joi.object({
    title: Joi.string().min(5).required(),

    subheading: Joi.string().allow(''),

    content: Joi.string().min(20).required(),

    author: Joi.string().default('Guest'),

    category: Joi.string().default('General'),

    tags: Joi.array().items(Joi.string()).default([])
});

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

        const newArticle = new Article(value);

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

        // Check whether the ID is valid
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        const article = await Article.findById(id);

        // Check whether the article exists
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

        // Validate article ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Validate updated article data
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

        const updatedArticle = await Article.findByIdAndUpdate(
            id,
            value,
            { new: true, runValidators: true }
        );

        if (!updatedArticle) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        return res.status(200).json({
            message: 'Article updated successfully',
            data: updatedArticle
        });

    } catch (error) {
        next(error);
    }
};
// DELETE ARTICLE BY ID
const deleteArticle = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Validate article ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        const deletedArticle = await Article.findByIdAndDelete(id);

        if (!deletedArticle) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        return res.status(200).json({
            message: 'Article deleted successfully',
            data: deletedArticle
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

        const articles = await Article.find({
            $or: [
                { title: searchRegex },
                { subheading: searchRegex },
                { content: searchRegex },
                { author: searchRegex },
                { category: searchRegex },
                { tags: searchRegex }
            ]
        }).sort({ createdAt: -1 });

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
module.exports = {
    createArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
};