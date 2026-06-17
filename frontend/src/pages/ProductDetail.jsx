import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getProductById } from '../utils/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await getProductById(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div style={styles.loading}>Loading...</div>;

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name}
          style={styles.image}
        />
        <div style={styles.details}>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.category}>{product.category}</p>
          <p style={styles.price}>₦{product.price.toLocaleString()}</p>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.stock}>
            {product.countInStock > 0 ? `${product.countInStock} in stock` : 'Out of stock'}
          </p>
          <button
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            style={{
              ...styles.button,
              backgroundColor: product.countInStock === 0 ? '#ccc' : '#e94560'
            }}
          >
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  loading: {
    textAlign: 'center',
    padding: '80px',
    fontSize: '1.2rem'
  },
  container: {
    display: 'flex',
    gap: '48px',
    padding: '48px 32px',
    flexWrap: 'wrap'
  },
  image: {
    width: '400px',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  details: {
    flex: 1,
    minWidth: '280px'
  },
  name: {
    fontSize: '2rem',
    color: '#1a1a2e',
    marginBottom: '8px'
  },
  category: {
    color: '#888',
    textTransform: 'capitalize',
    marginBottom: '16px'
  },
  price: {
    fontSize: '1.5rem',
    color: '#e94560',
    fontWeight: 'bold',
    marginBottom: '16px'
  },
  description: {
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '16px'
  },
  stock: {
    color: '#333',
    marginBottom: '24px'
  },
  button: {
    padding: '14px 32px',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold'
  }
};

export default ProductDetail;