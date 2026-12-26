const express = require('express');
const cors = require('cors');

const articleRoutes = require('./routes/article.routes');
const authRoutes = require('./routes/auth.routes');

const requestLogger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Global middleware
app.use(express.json());
app.use(cors());
app.use(requestLogger);

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Blog API!',
        status: 'API is running successfully'
    });
});

// Authentication routes
app.use('/auth', authRoutes);

// Article routes
app.use('/api/articles', articleRoutes);

// Global error handler
app.use(errorHandler);

module.exports = app;