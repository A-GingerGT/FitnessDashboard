import clsx from "clsx";
import styles from "./Card.module.css";

export interface Prop {
    title: string;
    children: React.ReactNode; // All cards will have children to display, but children should be generic
    className?: string;
}

export default function Card({ title, children, className }: Prop) {
    return (
        <div className={clsx(styles.card, className)}>
            <h3>{title}</h3>
            <div className={styles.body}>{children}</div>
        </div>
    );
}