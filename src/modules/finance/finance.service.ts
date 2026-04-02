import * as repo from "./finance.repository";
import { CreateRecordInput, FilterQuery } from "./finance.types";

export const createRecordService = async (data: CreateRecordInput) => {
  if (data.amount <= 0) {
    throw new Error("Amount must be positive");
  }

  return repo.createRecord(data);
};

export const getRecordsService = async (filters: FilterQuery) => {
  return repo.getRecords(filters);
};

export const updateRecordService = async (id: string, data: any) => {
  return repo.updateRecord(id, data);
};

export const deleteRecordService = async (id: string) => {
  return repo.deleteRecord(id);
};