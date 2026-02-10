import { Router, Request, Response } from "express";

const router = Router();

// Placeholder: WHOOP API integration status
router.get("/status", (_req: Request, res: Response) => {
  res.json({
    connected: false,
    message: "WHOOP API integration not yet configured.",
  });
});

export default router;
