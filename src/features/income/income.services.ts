import { prisma } from "../../db.ts";
import { ApiError } from "../../utilities/customError.ts";
import type { INCOMEREQBODY } from "./income.type.ts";

export const getAllIncomeService = async (id: number) => {
  console.log(id);

  // const getAllIncome = await prisma.income.
};

// create income

export const creatingIncome = async (data: INCOMEREQBODY, userId: number) => {
  const updateData = {
    userId: Number(userId),
    amount: Number(data.amount),
    title: data.title,
    categoryId: Number(data?.incomeCategoryId),
    // incomeCategoryName: data?.incomeCategoryName,
    paymentMetodeId: Number(data?.paymentMetodeId),
    paymentMetodeName: data?.paymentMetodeName,
    note: data?.note,
    dateOfPayment: data?.dateOfPayment,
    statusName: data?.statusName,
    statusId: Number(data?.statusId),
  };

  const findCategory = await prisma.category.findUnique({
    where: {
      userId,
      id: updateData?.categoryId
    },
  });

  if (!findCategory) {
    throw new ApiError(404, "The Category Not Found");
  }

  const createIncome = await prisma.income.create({
    data: updateData,
  });

  if (!createIncome) {
    throw new ApiError(500, "Income is not created successfully");
  }
  return createIncome;
};
