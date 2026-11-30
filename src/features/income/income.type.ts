import type { PaymentType, Status } from "../../generated/prisma/enums.ts";

export type INCOMEREQBODY =  {
 amount: number;
  title: string;
  incomeCategoryId: number;
  incomeCategoryName: string;
  paymentMetodeId: number;
  paymentMetodeName: PaymentType;
  note: string;
  dateOfPayment: string;
  statusName: Status;
  statusId: number;
}