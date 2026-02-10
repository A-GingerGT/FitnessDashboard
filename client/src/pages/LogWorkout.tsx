import { useState, FormEvent } from "react";
import { createWorkout } from "../api/client";
import styles from "./LogWorkout.module.css";
import Card from "../components/Card";

interface Props {
  onLogged: () => void;
}

export default function LogWorkout({ onLogged }: Props) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!type || !duration) {
      setError("Type and duration are required.");
      return;
    }

    try {
      await createWorkout({
        date,
        type,
        duration_minutes: Number(duration),
        calories: calories ? Number(calories) : null,
        notes: notes || null,
      });
      setType("");
      setDuration("");
      setCalories("");
      setNotes("");
      onLogged();
    } catch {
      setError("Failed to save workout.");
    }
  };

  return (
    <div>
      <h2>Log Workout</h2>
      <Card title={styles.card}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Date
            <input
              className={styles.input}
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Type
            <input
              className={styles.input}
              type="text"
              placeholder="e.g. run, lift, swim"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Duration (minutes)
            <input
              className={styles.input}
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Calories (optional)
            <input
              className={styles.input}
              type="number"
              min="0"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Notes (optional)
            <textarea
              className={styles.textarea}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.submitBtn} type="submit">Save Workout</button>
        </form>
      </Card>
    </div>
  );
}
