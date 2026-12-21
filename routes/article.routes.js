

const express = require('express');

const router = express.Router();

const {
    requireAuth,
    authorizeRoles
} = require('../middleware/requireAuth');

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
router.post('/', authorizeRoles('author', 'editor', 'admin'), createArticle);

// READ all articles
router.get('/', getAllArticles);

// SEARCH articles
router.get('/search', searchArticles);

// READ one article
router.get('/:id', getArticleById);

// FULL UPDATE article
router.put('/:id', authorizeRoles('author', 'editor', 'admin'), updateArticle);

// PARTIAL UPDATE article
router.patch('/:id', patchArticle);

// DELETE article
router.delete('/:id', authorizeRoles('author', 'editor', 'admin'), deleteArticle);

module.exports = router;