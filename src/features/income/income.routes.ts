import express from "express";
import { createIncome, deleteIncome, getAllIncome, getSingleIncome, updateIncome } from "./income.controllers.ts";

const incomeRoutes = express.Router();

// get all income
incomeRoutes.get("/getAllIncome",getAllIncome);


// get single income
incomeRoutes.get(`/getAllIncome/:id`,getSingleIncome);


// create income
incomeRoutes.post("/createIncome",createIncome);


// delete income
incomeRoutes.delete("/deleteIncome/:id",deleteIncome);


// update income
incomeRoutes.patch("/updateIncome/:id",updateIncome);


export { incomeRoutes };
