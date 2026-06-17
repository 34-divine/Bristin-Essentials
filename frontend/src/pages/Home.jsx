import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../utils/api';

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await getProducts();
      setFeatured(data.slice(0, 4));
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      <Navbar />
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to Bristin Essentials</h1>
        <p style={styles.heroText}>Quality clothing and kitchen essentials at your fingertips.</p>
        <Link to="/shop" style={styles.heroButton}>Shop Now</Link>
      </div>

      <div style={styles.categories}>
        <Link to="/shop?category=clothing" style={styles.categoryCard}>
          <h2 style={styles.categoryTitle}>Clothing</h2>
          <p style={styles.categoryText}>Browse our clothing collection</p>
        </Link>
        <Link to="/shop?category=kitchen" style={styles.categoryCard}>
          <h2 style={styles.categoryTitle}>Kitchen</h2>
          <p style={styles.categoryText}>Browse our kitchen essentials</p>
        </Link>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Products</h2>
        <div style={styles.grid}>
          {featured.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
        <div style={styles.viewAll}>
          <Link to="/shop" style={styles.viewAllButton}>View All Products</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  hero: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '80px 32px',
    textAlign: 'center'
  },
  heroTitle: {
    fontSize: '2.5rem',
    marginBottom: '16px',
    color: '#fff'
  },
  heroText: {
    fontSize: '1.1rem',
    color: '#aaa',
    marginBottom: '32px'
  },
  heroButton: {
    backgroundColor: '#fff',
    color: '#1a1a2e',
    padding: '14px 32px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  categories: {
    display: 'flex',
    gap: '24px',
    padding: '48px 32px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    backgroundColor: '#f9f6f1'
  },
  categoryCard: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '40px 60px',
    borderRadius: '8px',
    textDecoration: 'none',
    textAlign: 'center'
  },
  categoryTitle: {
    color: '#fff',
    marginBottom: '8px'
  },
  categoryText: {
    color: '#aaa',
    fontSize: '0.9rem'
  },
  section: {
    padding: '48px 32px',
    backgroundColor: '#f9f6f1'
  },
  sectionTitle: {
    fontSize: '1.8rem',
    marginBottom: '24px',
    color: '#1a1a2e'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px'
  },
  viewAll: {
    textAlign: 'center',
    marginTop: '32px'
  },
  viewAllButton: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '12px 32px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '1rem'
  }
};

export default Home;