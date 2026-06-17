import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div>
        <Navbar />
        <div style={styles.empty}>
          <h2 style={styles.emptyTitle}>Your cart is empty</h2>
          <Link to="/shop" style={styles.shopLink}>Continue Shopping</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.title}>Your Cart</h1>
        <div style={styles.items}>
          {cartItems.map((item) => (
            <div key={item._id} style={styles.item}>
              <img src={`http://localhost:5000${item.image}`} alt={item.name} style={styles.image} />
              <div style={styles.info}>
                <h3 style={styles.name}>{item.name}</h3>
                <p style={styles.price}>₦{item.price.toLocaleString()}</p>
              </div>
              <div style={styles.quantity}>
                <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} style={styles.qtyBtn}>-</button>
                <span style={styles.qtyValue}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
              </div>
              <p style={styles.subtotal}>₦{(item.price * item.quantity).toLocaleString()}</p>
              <button onClick={() => removeFromCart(item._id)} style={styles.remove}>Remove</button>
            </div>
          ))}
        </div>
        <div style={styles.summary}>
          <h2 style={styles.total}>Total: ₦{totalPrice.toLocaleString()}</h2>
          <Link to="/checkout" style={styles.checkoutBtn}>Proceed to Checkout</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  container: { padding: '48px 32px', backgroundColor: '#f9f6f1', minHeight: '100vh' },
  title: { fontSize: '2rem', color: '#1a1a2e', marginBottom: '32px' },
  empty: { textAlign: 'center', padding: '80px', backgroundColor: '#f9f6f1', minHeight: '100vh' },
  emptyTitle: { color: '#1a1a2e', marginBottom: '16px' },
  shopLink: {
    display: 'inline-block',
    marginTop: '16px',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: '4px',
    textDecoration: 'none'
  },
  items: { display: 'flex', flexDirection: 'column', gap: '16px' },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    padding: '16px',
    border: '1px solid #e8e2d9',
    borderRadius: '8px',
    flexWrap: 'wrap',
    backgroundColor: '#fff'
  },
  image: { width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' },
  info: { flex: 1, minWidth: '150px' },
  name: { fontSize: '1rem', fontWeight: 'bold', marginBottom: '4px', color: '#1a1a2e' },
  price: { color: '#888', fontSize: '0.9rem' },
  quantity: { display: 'flex', alignItems: 'center', gap: '12px' },
  qtyBtn: {
    width: '32px',
    height: '32px',
    border: '1px solid #e8e2d9',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    backgroundColor: '#fff'
  },
  qtyValue: { fontSize: '1rem', fontWeight: 'bold' },
  subtotal: { fontWeight: 'bold', color: '#1a1a2e', minWidth: '100px' },
  remove: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#888',
    cursor: 'pointer',
    fontSize: '0.9rem'
  },
  summary: { marginTop: '32px', textAlign: 'right' },
  total: { fontSize: '1.5rem', color: '#1a1a2e', marginBottom: '16px' },
  checkoutBtn: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '14px 32px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: 'bold'
  }
};

export default Cart;