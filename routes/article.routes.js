const express = require('express');

const router = express.Router();

const {
    createArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
} = require('../controllers/article.controller');

// CREATE article
router.post('/', createArticle);

// READ all articles
router.get('/', getAllArticles);

// SEARCH articles
router.get('/search', searchArticles);

// READ one article
router.get('/:id', getArticleById);

// UPDATE article
router.put('/:id', updateArticle);

// DELETE article
router.delete('/:id', deleteArticle);

module.exports = router;