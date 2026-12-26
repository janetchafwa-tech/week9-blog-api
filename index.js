

require('dotenv').config();
const checkEnv = require('./src/config/checkEnv');
checkEnv();
const app = require('./src/app');
const connectDB = require('./src/config/connectDB');

const PORT = process.env.PORT || 3007;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();