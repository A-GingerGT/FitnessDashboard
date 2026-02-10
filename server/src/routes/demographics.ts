import { Router, Request, Response } from "express";
import db from "../db.js";
import { CreateDemographicInput } from "shared";

const router = Router();

// GET /api/demographics — list all demographics
router.get("/", (_req: Request, res: Response) => {
  const demographics = db.prepare("SELECT * FROM demographics ORDER BY create_at DESC").all();
  res.json(demographics);
});

// POST /api/demographics — create a new demographic record
router.post("/", (req: Request, res: Response) => {
  const { date, age, weight, first_name, last_name } =
    req.body as CreateDemographicInput;

  if (age == null || weight == null || !first_name || !last_name) {
    res.status(400).json({ error: "date, age, weight, first_name, and last_name are required" });
    return;
  }

  const result = db
    .prepare(
      `INSERT INTO demographics (date, age, weight, first_name, last_name)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(date, age, weight, first_name, last_name);

  const demographic = db
    .prepare("SELECT * FROM demographics WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(demographic);
});

// DELETE /api/demographics/:id
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const result = db.prepare("DELETE FROM demographics WHERE id = ?").run(id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Demographic not found" });
    return;
  }

  res.json({ deleted: true });
});

export default router;
