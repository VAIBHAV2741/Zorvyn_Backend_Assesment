import { Request, Response } from "express";
import * as service from "./finance.service";
import { createRecordSchema } from "../../utils/validation";
import { FilterQuery } from "./finance.types";

export const createRecord = async (req: Request, res: Response) => {
  try {
    const validatedData = createRecordSchema.parse(req.body);

    const record = await service.createRecordService(validatedData);

    res.status(201).json(record);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Invalid request";

    res.status(400).json({ message });
  }
};

export const getRecords = async (req: Request, res: Response) => {
  try {
    const filters: FilterQuery = req.query as any;

    const records = await service.getRecordsService(filters);

    res.json(records);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Error fetching records";

    res.status(500).json({ message });
  }
};

export const updateRecord = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const record = await service.updateRecordService(id, req.body);

    res.json(record);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Update failed";

    res.status(400).json({ message });
  }
};

export const deleteRecord = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    await service.deleteRecordService(id);

    res.json({
      message: "Deleted successfully",
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Delete failed";

    res.status(400).json({ message });
  }
};