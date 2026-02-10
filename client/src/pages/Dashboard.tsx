import { useEffect, useState } from "react";
import { Demographic, Workout } from "shared";
import { getWorkouts, deleteWorkout, getDemographics, deleteDemographic } from "../api/client";
import WorkoutLog from "../components/WorkoutLog";
import Card from "../components/Card";
import styles from "./Dashboard.module.css";
import DemographicLog from "../components/DemographicLog";

export default function Dashboard() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [demographics, setDemographics] = useState<Demographic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getWorkouts(), getDemographics()])
      .then(([workoutData, demographicData]) => {
        setWorkouts(workoutData);
        setDemographics(demographicData);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleWorkoutDelete = async (id: number) => {
    await deleteWorkout(id);
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  };

  const handleDemographicDelete = async (id: number) => {
    await deleteDemographic(id);
    setDemographics((prev) => prev.filter((d) => d.id !== id));
  };

  const totalMinutes = workouts.reduce((s, w) => s + w.duration_minutes, 0);
  const totalCalories = workouts.reduce((s, w) => s + (w.calories ?? 0), 0);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Dashboard</h2>
      <div className={styles.stats}>
        <Card title="Workouts Completed">
          <p>{workouts.length}</p>
        </Card>
        <Card title="Total Minutes">
          <p>{totalMinutes}</p>
        </Card>
        <Card title="Total Calories">
          <p>{totalCalories}</p>
        </Card>
        <Card title="Demographics Logged">
          <p>{demographics.length}</p>
        </Card>
      </div>
      <Card title="Historical Data" className={styles.organizer}>
        <Card title="Workouts">
          <WorkoutLog workouts={workouts} onDelete={handleWorkoutDelete} />
        </Card>
        <Card title="Demographics">
          <DemographicLog demographics={demographics} onDelete={handleDemographicDelete} />
        </Card>
      </Card>
      
      
    </div>
  );
}
