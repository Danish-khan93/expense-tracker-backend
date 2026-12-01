import { type Request, type Response } from "express";
import { GlobalResponse } from "../utilities/GlobalResponse.ts";
import {
  getAllCategoryTypeService,
  getAllPaymentTypeService,
  getAllStatusService,
} from "./dropDowns.services.ts";
import { ApiError } from "../utilities/customError.ts";

export const getAllPaymentTypeController = (req: Request, res: Response) => {
  const PaymentType = getAllPaymentTypeService();

  res
    .status(200)
    .json(
      new GlobalResponse(
        "success",
        200,
        PaymentType,
        "Get All Payment Type Successfully",
      ),
    );
};
export const getAllCategoryType = (req: Request, res: Response) => {
  const categoryType = getAllCategoryTypeService();

  res
    .status(200)
    .json(
      new GlobalResponse(
        "success",
        200,
        categoryType,
        "Get All Payment Type Successfully",
      ),
    );
};

export const getAllStatus = (req: Request, res: Response) => {
  const { type } = req?.query;
  console.log(type);

  if (type !== "income" && type !== "expense") {
    throw new ApiError(400, "Invalid transaction type");
  } else {
    const status = getAllStatusService(type);

    res
      .status(200)
      .json(
        new GlobalResponse(
          "success",
          200,
          status,
          "Get All Payment Type Successfully",
        ),
      );
  }
};
