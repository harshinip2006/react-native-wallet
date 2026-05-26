import express from "express";
import dotenv from "dotenv";
import { initDB} from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();

const app = express();
// middleware to all routes
app.use(rateLimiter);
app.use(express.json());
app.use("/api/transactions", transactionsRoute); //here /api/transactions is the base route and all routes in transactionsRoute
                                                    //  will be prefixed with this so it will call transactionsRoute.js file for any route starting with /api/transactions

const PORT=process.env.PORT || 5001;



initDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server is running on PORT:",PORT);
    });                 
});
