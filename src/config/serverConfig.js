const dotenv=require('dotenv')


// dotenv.config()
dotenv.config({ path: require('path').resolve(__dirname, '../../.env') });

module.exports={
    PORT:process.env.PORT,
    DB_URL:process.env.DB_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRY: process.env.JWT_EXPIRY,
    FRONTEND_URL:process.env.FRONTEND_URL,
    COOKIE_SECURE: process.env.NODE_ENV === 'production',
    API_KEY:process.env.API_KEY,
    GEMINI_API_KEY : process.env.GEMINI_API_KEY
}
console.log("PORT:", process.env.PORT);
console.log("DB_URL:", process.env.DB_URL);