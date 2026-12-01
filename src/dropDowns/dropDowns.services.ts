import { PaymentType, Type, Status } from "../generated/prisma/client.ts";
import { ApiError } from "../utilities/customError.ts";

type STATUSTYPE = "income" | "expense";

export const getAllPaymentTypeService = () => {
  const paymentMethodeType = Object.values(PaymentType).map((val, index) => {
    return {
      value: val,
      id: index + 1,
      label: val.replace(/([a-z])([A-Z])/g, "$1 $2"),
    };
  });

  if (!paymentMethodeType) {
    throw new ApiError(500, "Failed to retrieve payment types");
  }

  return paymentMethodeType;
};

export const getAllCategoryTypeService = () => {
  const categoryType = Object.values(Type).map((val, index) => {
    return {
      value: val,
      id: index + 1,
      label: val.replace(/([a-z])([A-Z])/g, "$1 $2"),
    };
  });

  if (!categoryType) {
    throw new ApiError(500, "Failed to retrieve payment types");
  }

  return categoryType;
};

export const getAllStatusService = (type: STATUSTYPE) => {
  if (type !== "income" && type !== "expense") {
    throw new ApiError(404, "Worng Type");
  } else {
    const status = Object.values(Status).filter((val, index) => {
      if (type === "income") {
        return val !== "Paid";
      } else {
        return val !== "Received";
      }
    });
    
    const finalStatus = status.map((value,index)=>{
        return {
          value: value,
          id: index + 1,
          label: value.replace(/([a-z])([A-Z])/g, "$1 $2"),
        };
      })

    if (!finalStatus) {
      throw new ApiError(500, "Failed to retrieve payment types");
    }

    return finalStatus;
  }
};
