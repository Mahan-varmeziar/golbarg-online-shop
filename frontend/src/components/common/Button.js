import styles from './Button.module.css';

export default function Button({
	children,
	variant = 'primary',
	block = false,
	className = '',
	...props
}) {
	return (
		<button
			className={`${styles.btn} ${styles[variant]} ${block ? styles.block : ''} ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}
