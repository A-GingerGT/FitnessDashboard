import { Workout } from "shared";
import styles from "./WorkoutLog.module.css";

interface Props {
  workouts: Workout[];
  onDelete: (id: number) => void;
}

export default function WorkoutLog({ workouts, onDelete }: Props) {
  if (workouts.length === 0) {
    return <p>No workouts logged yet. Add one to get started!</p>;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Duration (min)</th>
          <th>Calories</th>
          <th>Notes</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {workouts.map((w) => (
          <tr key={w.id}>
            <td>{w.date}</td>
            <td>{w.type}</td>
            <td>{w.duration_minutes}</td>
            <td>{w.calories ?? "—"}</td>
            <td>{w.notes ?? ""}</td>
            <td>
              <button className={styles.deleteBtn} onClick={() => onDelete(w.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
