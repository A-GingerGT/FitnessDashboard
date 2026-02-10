import { Router, Request, Response } from "express";
import db from "../db.js";
import { CreateWorkoutInput } from "shared";

const router = Router();

// GET /api/workouts — list all workouts, optional ?from=&to= date filters
router.get("/", (_req: Request, res: Response) => {
  const { from, to } = _req.query;

  let sql = "SELECT * FROM workouts";
  const params: string[] = [];

  if (from || to) {
    const conditions: string[] = [];
    if (typeof from === "string") {
      conditions.push("date >= ?");
      params.push(from);
    }
    if (typeof to === "string") {
      conditions.push("date <= ?");
      params.push(to);
    }
    sql += " WHERE " + conditions.join(" AND ");
  }

  sql += " ORDER BY date DESC";

  const workouts = db.prepare(sql).all(...params);
  res.json(workouts);
});

// POST /api/workouts — create a new workout
router.post("/", (req: Request, res: Response) => {
  const { date, type, duration_minutes, calories, notes } =
    req.body as CreateWorkoutInput;

  if (!date || !type || duration_minutes == null) {
    res.status(400).json({ error: "date, type, and duration_minutes are required" });
    return;
  }

  const result = db
    .prepare(
      `INSERT INTO workouts (date, type, duration_minutes, calories, notes)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(date, type, duration_minutes, calories ?? null, notes ?? null);

  const workout = db
    .prepare("SELECT * FROM workouts WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(workout);
});

// DELETE /api/workouts/:id
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const result = db.prepare("DELETE FROM workouts WHERE id = ?").run(id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Workout not found" });
    return;
  }

  res.json({ deleted: true });
});

export default router;
