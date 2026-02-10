import { Demographic } from "shared";
import styles from "../components/DemographicLog.module.css"

interface Props {
    demographics: Demographic[];
    onDelete: (id: number) => void;
}

export default function DemographicLog({ demographics, onDelete }: Props) {

    return (
        <>
            <table className={styles.table}>
                <tr>
                    <th>Date</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Age</th>
                    <th>Weight</th>
                </tr>
                <tbody>
                {demographics.map((d) => (
                    <tr>
                        <td>{d.date}</td>
                        <td>{d.first_name}</td>
                        <td>{d.last_name}</td>
                        <td>{d.age}</td>
                        <td>{d.weight}</td>
                        <td>
                            <button className={styles.deleteBtn} onClick={() => onDelete(d.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            
        </>
    );
}