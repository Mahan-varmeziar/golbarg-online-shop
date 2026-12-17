import styles from './EmptyState.module.css';

export default function EmptyState({ icon = '🌸', title, description, action }) {
	return (
		<div className={styles.wrap}>
			<div className={styles.icon}>{icon}</div>
			<div className={styles.title}>{title}</div>
			{description && <p>{description}</p>}
			{action}
		</div>
	);
}
