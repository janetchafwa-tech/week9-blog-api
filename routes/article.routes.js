

const express = require('express');

const router = express.Router();

const requireAuth = require('../middleware/requireAuth');

const {
    createArticle,
    getAllArticles,
    getArticleById,
    updateArticle,
    patchArticle,
    deleteArticle,
    searchArticles
} = require('../controllers/article.controller');

// Protect all article routes
router.use(requireAuth);

// CREATE article
router.post('/', createArticle);

// READ all articles
router.get('/', getAllArticles);

// SEARCH articles
router.get('/search', searchArticles);

// READ one article
router.get('/:id', getArticleById);

// FULL UPDATE article
router.put('/:id', updateArticle);

// PARTIAL UPDATE article
router.patch('/:id', patchArticle);

// DELETE article
router.delete('/:id', deleteArticle);

module.exports = router;