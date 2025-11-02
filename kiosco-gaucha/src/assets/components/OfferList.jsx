import { offers } from '../data/offers';
import OfferCard from './OfferCard';
import styles from '../styles/OfferList.module.css';

export default function OfferList() {
  return (
    <section className={styles.list}>
      <h2>Ofertas</h2>
      <div className={styles.grid}>
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </section>
  );
}