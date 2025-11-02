import styles from '../styles/OfferCard.module.css';

export default function OfferCard({ offer }) {
  const discount = offer.originalPrice - offer.discountedPrice;
  const percentage = Math.round((discount / offer.originalPrice) * 100);

  return (
    <div className={styles.card}>
      <img src={offer.image} alt={offer.name} className={styles.image} />
      <h3>{offer.name}</h3>
      <p className={styles.price}>
        <span className={styles.original}>${offer.originalPrice}</span>
        <span className={styles.discounted}>${offer.discountedPrice}</span>
      </p>
      <p className={styles.savings}>Ahorro: ${discount} ({percentage}%)</p>
    </div>
  );
}