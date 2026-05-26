import express from "express";
import { sql } from "../config/db.js";
import { createTransaction, getTransactionsByUserId,deleteTransaction,getSummaryByUserId } from "../controllers/transactionsController.js";

const router= express.Router();

router.get("/:userId", getTransactionsByUserId); // here :userId is a route parameter then it calls getTransactionsByUserId function which is imported from transactionsController.js

router.post("/", createTransaction); //similarly for post request it calls createTransaction function

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", getSummaryByUserId);
export default router;
