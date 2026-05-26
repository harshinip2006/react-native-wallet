import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        // here we kept it simple by using a static key for all users, but in real world apps you can use user IP or user ID as key
        const { success } = await ratelimit.limit("My rate limiter key");
        if (!success) {
            return res.status(429).json({ message: "Too many requests. Please try again later." });
        }
        next();
    } catch (error) {
        console.error("Rate Limiter Error:", error);
        next(error);
    }
};
export default rateLimiter;