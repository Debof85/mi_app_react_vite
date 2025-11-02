import { categories } from '../data/categories';
import styles from '../styles/CategoryBar.module.css';

export default function CategoryBar({ onSelect, selected }) {
  return (
    <div className={styles.bar}>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`${styles.category} ${selected === cat.name ? styles.active : ''}`}
          onClick={() => onSelect(cat.name)}
        >
          <span className={styles.icon}>{cat.icon}</span>
          <span className={styles.label}>{cat.name}</span>
        </button>
      ))}
    </div>
  );
}