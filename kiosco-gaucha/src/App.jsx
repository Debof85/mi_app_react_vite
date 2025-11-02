import { useState } from 'react';
import Navbar from './assets/components/Navbar';
import CategoryBar from './assets/components/CategoryBar';
import OfferList from './assets/components/OfferList';
import ProductList from './assets/components/ProductList';
import { offers } from './assets/data/offers';
import { products } from './assets/data/products';
import './App.css'; // <-- aquí importás el CSS normal

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedView, setSelectedView] = useState('products'); // 'products' o 'offers'

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const filteredOffers = selectedCategory
    ? offers.filter((o) => o.category === selectedCategory)
    : offers;

  const views = [
    { key: 'products', label: 'Productos', icon: '🛍️' },
    { key: 'offers', label: 'Promociones', icon: '🔥' }
  ];

  return (
    <>
      <Navbar />

      <div className="topBar">
        <div className="viewCategories">
          {views.map((view) => (
            <span
              key={view.key}
              className={`viewCategory ${selectedView === view.key ? 'active' : ''}`}
              onClick={() => setSelectedView(view.key)}
            >
              <span className="icon">{view.icon}</span>
              {view.label}
            </span>
          ))}
        </div>

        <CategoryBar
          onSelect={setSelectedCategory}
          selected={selectedCategory}
        />
      </div>

      {selectedView === 'products' && <ProductList products={filteredProducts} />}
      {selectedView === 'offers' && <OfferList offers={filteredOffers} />}
    </>
  );
}

export default App;
