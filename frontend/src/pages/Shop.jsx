import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) setCategory(cat);
  }, [location]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await getProducts({ category, search });
      setProducts(data);
    };
    fetchProducts();
  }, [category, search]);

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.title}>Shop</h1>
        <div style={styles.filters}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.select}
          >
            <option value="">All Categories</option>
            <option value="clothing">Clothing</option>
            <option value="kitchen">Kitchen</option>
          </select>
        </div>
        {products.length === 0 ? (
          <p style={styles.empty}>No products found.</p>
        ) : (
          <div style={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  container: { padding: '48px 32px', backgroundColor: '#f9f6f1', minHeight: '100vh' },
  title: { fontSize: '2rem', marginBottom: '24px', color: '#1a1a2e' },
  filters: { display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' },
  input: {
    padding: '10px 16px',
    borderRadius: '4px',
    border: '1px solid #e8e2d9',
    fontSize: '1rem',
    flex: 1,
    minWidth: '200px',
    backgroundColor: '#fff'
  },
  select: {
    padding: '10px 16px',
    borderRadius: '4px',
    border: '1px solid #e8e2d9',
    fontSize: '1rem',
    backgroundColor: '#fff'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px'
  },
  empty: { textAlign: 'center', color: '#888', fontSize: '1.1rem', marginTop: '48px' }
};

export default Shop;