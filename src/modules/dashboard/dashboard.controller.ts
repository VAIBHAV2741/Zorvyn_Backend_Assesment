import { Request, Response } from "express";
import * as service from "./dashboard.service";

export const getSummary = async (req: Request, res: Response) => {
  try {
    const data = await service.getSummary();
    res.json(data);
  } catch {
    res.status(500).json({ message: "Error fetching summary" });
  }
};

export const getCategoryTotals = async (req: Request, res: Response) => {
  try {
    const data = await service.getCategoryTotals();
    res.json(data);
  } catch {
    res.status(500).json({ message: "Error fetching category totals" });
  }
};

export const getTrends = async (req: Request, res: Response) => {
  try {
    const data = await service.getMonthlyTrends();
    res.json(data);
  } catch {
    res.status(500).json({ message: "Error fetching trends" });
  }
};