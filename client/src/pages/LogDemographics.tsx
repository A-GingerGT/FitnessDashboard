import { FormEvent, useState } from "react";
import Card from "../components/Card";
import styles from "./LogDemographics.module.css"
import { createDemographic } from "../api/client";

export interface Props {
  onLogged: () => void; // Allows parent to define function
}

export default function LogDemographics({ onLogged }: Props) {
  // Define things that submit will need
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [first_name, setFirstName] = useState("John");
  const [last_name, setLastName] = useState("Doe")
  // Implement ability for custom error handling
  const [error, setError] = useState("");

  const handleSubmit =  async (e:FormEvent) => {
    e.preventDefault();
    setError("");

    if(!age || !weight)
    {
      setError("Age and Weight are required fields")
      return;
    }

    try {
      await createDemographic({
        date,
        age: Number(age),
        weight: Number(weight),
        first_name,
        last_name 
      });
      setDate("")
      setAge("");
      setWeight("");
      setFirstName("");
      setLastName("");
      onLogged();
    } catch {
      setError("Failed to save demographic")
    }
  };
   
  return (
    <div>
      <h2>Log Demographics</h2>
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
            First Name
            <input 
              className={styles.input}
              type="text" 
              value={first_name}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Last Name
            <input 
              className={styles.input}
              type="text" 
              value={last_name}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Age (in years)
            <input 
              className={styles.input}
              type="number"
              min="0"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            Weight (in pounds)
            <input 
              className={styles.input}
              type="number" 
              min="1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </label>
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.submitBtn} type="submit">Save Demographic</button>
        </form>
      </Card>
    </div>
  );
}