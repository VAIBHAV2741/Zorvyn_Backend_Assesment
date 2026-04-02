import prisma from "../../config/db";
import { CreateRecordInput, FilterQuery } from "./finance.types";

export const createRecord = async (data: CreateRecordInput) => {
  return prisma.financialRecord.create({
    data: {
      ...data,
      date: new Date(data.date),
    },
  });
};

export const getRecords = async (filters: FilterQuery) => {
  return prisma.financialRecord.findMany({
    where: {
      type: filters.type,
      category: filters.category,
      date: {
        gte: filters.startDate ? new Date(filters.startDate) : undefined,
        lte: filters.endDate ? new Date(filters.endDate) : undefined,
      },
    },
    orderBy: { date: "desc" },
  });
};

export const updateRecord = async (id: string, data: any) => {
  return prisma.financialRecord.update({
    where: { id },
    data,
  });
};

export const deleteRecord = async (id: string) => {
  return prisma.financialRecord.delete({
    where: { id },
  });
};