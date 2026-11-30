// REQUEST LOGGER MIDDLEWARE

const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();

    console.log(
        `[${timestamp}] ${req.method} ${req.originalUrl} - IP: ${req.ip}`
    );

    next();
};

module.exports = requestLogger;