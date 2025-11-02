import { products } from '../data/products';
import ProductCard from './ProductCard';
import styles from '../styles/ProductList.module.css';

export default function ProductList() {
  return (
    <div className={styles.list}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}