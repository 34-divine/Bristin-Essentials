import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { createOrder } from '../utils/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const items = cartItems.map((item) => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price
      }));
      const { data } = await createOrder({ ...form, items, totalPrice });
      clearCart();
      toast.success('Order placed successfully');
      navigate(`/order-confirmation/${data._id}`);
    } catch (error) {
      toast.error('Failed to place order');
    }
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <h1 style={styles.title}>Checkout</h1>
        <div style={styles.layout}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <h2 style={styles.subtitle}>Delivery Details</h2>
            <input name="customerName" placeholder="Full Name" value={form.customerName} onChange={handleChange} required style={styles.input} />
            <input name="customerPhone" placeholder="Phone Number" value={form.customerPhone} onChange={handleChange} required style={styles.input} />
            <textarea name="customerAddress" placeholder="Delivery Address" value={form.customerAddress} onChange={handleChange} required style={styles.textarea} />
            <button type="submit" style={styles.button}>Place Order</button>
          </form>
          <div style={styles.summary}>
            <h2 style={styles.subtitle}>Order Summary</h2>
            {cartItems.map((item) => (
              <div key={item._id} style={styles.summaryItem}>
                <span>{item.name} x{item.quantity}</span>
                <span>₦{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={styles.total}>
              <span>Total</span>
              <span>₦{totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  container: { padding: '48px 32px', backgroundColor: '#f9f6f1', minHeight: '100vh' },
  title: { fontSize: '2rem', color: '#1a1a2e', marginBottom: '32px' },
  layout: { display: 'flex', gap: '48px', flexWrap: 'wrap' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, minWidth: '280px' },
  subtitle: { fontSize: '1.3rem', color: '#1a1a2e', marginBottom: '16px' },
  input: { padding: '12px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '1rem', backgroundColor: '#fff' },
  textarea: { padding: '12px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '1rem', minHeight: '100px', resize: 'vertical', backgroundColor: '#fff' },
  button: { backgroundColor: '#1a1a2e', color: '#fff', padding: '14px', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' },
  summary: { flex: 1, minWidth: '280px', backgroundColor: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #e8e2d9' },
  summaryItem: { display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.95rem' },
  total: { display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem', borderTop: '1px solid #e8e2d9', paddingTop: '12px', marginTop: '12px' }
};

export default Checkout;