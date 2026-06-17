import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>Bristin Essentials</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/shop" style={styles.link}>Shop</Link>
        <Link to="/cart" style={styles.link}>
          Cart {totalItems > 0 && <span style={styles.badge}>{totalItems}</span>}
        </Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#1a1a2e',
    color: '#fff'
  },
  logo: {
    color: '#fff',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  links: {
    display: 'flex',
    gap: '24px'
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1rem'
  },
  badge: {
    backgroundColor: '#fff',
    color: '#1a1a2e',
    borderRadius: '50%',
    padding: '2px 7px',
    fontSize: '0.75rem',
    marginLeft: '4px',
    fontWeight: 'bold'
  }
};

export default Navbar;