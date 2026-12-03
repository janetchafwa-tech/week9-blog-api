

require('dotenv').config();
console.log('JWT_SECRET configured:', Boolean(process.env.JWT_SECRET));
const express = require('express');
const cors = require('cors');

const connectDB = require('./database/connectDB');
const articleRoutes = require('./routes/article.routes');
const authRoutes = require('./routes/auth.routes');

const requestLogger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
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

// Start server after database connection
const PORT = process.env.PORT || 3007;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is listening on port ${PORT}`);
    });
};

startServer();
