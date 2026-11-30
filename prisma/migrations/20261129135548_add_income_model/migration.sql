-- CreateTable
CREATE TABLE "income" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "incomeCategoryId" INTEGER NOT NULL,
    "paymentMetodeId" INTEGER NOT NULL DEFAULT 1,
    "paymentMetodeName" "PaymentType" NOT NULL,
    "note" TEXT NOT NULL,
    "dateOfPayment" TEXT NOT NULL,
    "statusName" "Status" NOT NULL DEFAULT 'Pending',
    "statusId" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "income_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "income" ADD CONSTRAINT "income_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "income" ADD CONSTRAINT "income_incomeCategoryId_fkey" FOREIGN KEY ("incomeCategoryId") REFERENCES "category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
