import express from "express";
import cors from "cors";
import workoutsRouter from "./routes/workouts.js";
import whoopRouter from "./routes/whoop.js";
import demographicsRouter from "./routes/demographics.js"

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/workouts", workoutsRouter);
app.use("/api/whoop", whoopRouter);
app.use("/api/demographics", demographicsRouter)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
