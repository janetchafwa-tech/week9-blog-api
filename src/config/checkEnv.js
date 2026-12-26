const checkEnv = () => {
    const requiredVariables = [
        'MONGODB_URI',
        'JWT_SECRET'
    ];

    const missingVariables = requiredVariables.filter(
        (variable) => !process.env[variable]
    );

    if (missingVariables.length > 0) {
        console.error(
            `Missing required environment variables: ${missingVariables.join(', ')}`
        );

        process.exit(1);
    }

    console.log('Environment variables validated successfully.');
};

module.exports = checkEnv;