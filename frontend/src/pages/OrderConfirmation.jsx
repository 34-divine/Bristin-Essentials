import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getOrderById } from '../utils/api';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const { data } = await getOrderById(id);
      setOrder(data);
    };
    fetchOrder();
  }, [id]);

  if (!order) return <div style={styles.loading}>Loading...</div>;

  const whatsappNumber = '2348000000000';
  const message = `Hi, I just placed an order on Bristin Essentials. Order ID: ${order._id}. Name: ${order.customerName}. Total: ₦${order.totalPrice.toLocaleString()}`;
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>Order Confirmed!</h1>
          <p style={styles.text}>Thank you, {order.customerName}. Your order has been placed.</p>
          <p style={styles.orderId}>Order ID: {order._id}</p>
          <div style={styles.details}>
            <p><strong>Phone:</strong> {order.customerPhone}</p>
            <p><strong>Address:</strong> {order.customerAddress}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Payment:</strong> {order.paymentStatus}</p>
            <p><strong>Total:</strong> ₦{order.totalPrice.toLocaleString()}</p>
          </div>
          <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.whatsapp}>
            Notify Us on WhatsApp
          </a>
          <Link to="/shop" style={styles.shopLink}>Continue Shopping</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  loading: { textAlign: 'center', padding: '80px', fontSize: '1.2rem' },
  container: { padding: '48px 32px', display: 'flex', justifyContent: 'center', backgroundColor: '#f9f6f1', minHeight: '100vh' },
  card: { backgroundColor: '#fff', border: '1px solid #e8e2d9', borderRadius: '8px', padding: '48px', maxWidth: '600px', width: '100%', textAlign: 'center' },
  title: { fontSize: '2rem', color: '#1a1a2e', marginBottom: '16px' },
  text: { color: '#555', marginBottom: '8px' },
  orderId: { color: '#888', fontSize: '0.85rem', marginBottom: '24px' },
  details: { textAlign: 'left', backgroundColor: '#f9f6f1', padding: '24px', borderRadius: '8px', marginBottom: '24px', lineHeight: '2' },
  whatsapp: { display: 'block', backgroundColor: '#25D366', color: '#fff', padding: '14px 32px', borderRadius: '4px', textDecoration: 'none', fontSize: '1rem', fontWeight: 'bold', marginBottom: '16px' },
  shopLink: { display: 'block', backgroundColor: '#1a1a2e', color: '#fff', padding: '14px 32px', borderRadius: '4px', textDecoration: 'none', fontSize: '1rem' }
};

export default OrderConfirmation;