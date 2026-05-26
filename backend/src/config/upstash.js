//redis is used for rate limiting API requests to prevent abuse(limits so much of api requests)...for this redis it uses upstash as a service
import { Redis } from "@upstash/redis";
import { Ratelimit} from "@upstash/ratelimit";
import "dotenv/config";

// Create a new ratelimiter, that allows 100 requests per 60 seconds
const ratelimit = new Ratelimit({
  redis:Redis.fromEnv(),
  limiter:Ratelimit.slidingWindow(100,"60 s") // 100 requests per 60 seconds,
});

export default ratelimit;
