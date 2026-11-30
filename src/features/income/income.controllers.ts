import { type Request, type Response } from "express";
import { creatingIncome, getAllIncomeService } from "./income.services.ts";
import { GlobalResponse } from "../../utilities/GlobalResponse.ts";

// get all income
export const getAllIncome = (req: Request, res: Response) => {
  const userId = req.userId;
  console.log(userId);

  const getAllIncomeSerivce = getAllIncomeService(userId);
};

// get single income
export const getSingleIncome = (req: Request, res: Response) => {
  const { id } = req.params;
};

// create income
export const createIncome = async (req: Request, res: Response) => {
  const userId = req.userId;
  const data = req.body;
  console.log(data);
  console.log(userId);

  const createIncome = await creatingIncome(data, userId);

res
    .status(200)
    .json(
      new GlobalResponse(
        "Success",
        200,
        createIncome,
        "Income created Successfully",
      ),
    );


};

// update income

export const updateIncome = (req: Request, res: Response) => {
  // user id
  const userId = req.userId;
  console.log(userId);
};

// delete income

export const deleteIncome = (req: Request, res: Response) => {};
