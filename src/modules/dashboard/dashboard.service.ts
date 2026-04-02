import { FinancialRecord } from "@prisma/client";
import prisma from "../../config/db";

export const getSummary = async () => {
  const income = await prisma.financialRecord.aggregate({
    _sum: { amount: true },
    where: { type: "INCOME" },
  });

  const expense = await prisma.financialRecord.aggregate({
    _sum: { amount: true },
    where: { type: "EXPENSE" },
  });

  const totalIncome = income._sum.amount || 0;
  const totalExpense = expense._sum.amount || 0;

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  };
};

export const getCategoryTotals = async () => {
  return prisma.financialRecord.groupBy({
    by: ["category"],
    _sum: { amount: true },
  });
};

export const getMonthlyTrends = async () => {
  const records = await prisma.financialRecord.findMany();

  const monthly: Record<string, number> = {};

  records.forEach((r:FinancialRecord) => {
    const month = new Date(r.date).toISOString().slice(0, 7);

    monthly[month] = (monthly[month] || 0) + r.amount;
  });

  return monthly;
};