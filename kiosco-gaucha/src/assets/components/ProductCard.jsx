import styles from '../styles/ProductCard.module.css';

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} className={styles.image} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <span><strong>Price:</strong> ${product.price}</span>
    </div>
  );
}