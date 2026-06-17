import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div style={styles.card}>
      <Link to={`/product/${product._id}`}>
        <img
          src={`http://localhost:5000${product.image}`}
          alt={product.name}
          style={styles.image}
        />
      </Link>
      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.category}>{product.category}</p>
        <p style={styles.price}>₦{product.price.toLocaleString()}</p>
        <button onClick={handleAddToCart} style={styles.button}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #e8e2d9',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  info: {
    padding: '16px'
  },
  name: {
    fontSize: '1rem',
    fontWeight: 'bold',
    marginBottom: '4px',
    color: '#1a1a2e'
  },
  category: {
    fontSize: '0.85rem',
    color: '#888',
    marginBottom: '8px',
    textTransform: 'capitalize'
  },
  price: {
    fontSize: '1.1rem',
    color: '#1a1a2e',
    fontWeight: 'bold',
    marginBottom: '12px'
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  }
};

export default ProductCard;