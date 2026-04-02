export type RecordType = "INCOME" | "EXPENSE";

export interface CreateRecordInput {
  amount: number;
  type: RecordType;
  category: string;
  date: string;
  notes?: string;
  createdBy: string;
}

export interface FilterQuery {
  type?: RecordType;
  category?: string;
  startDate?: string;
  endDate?: string;
}