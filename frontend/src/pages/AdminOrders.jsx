import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOrders, updateOrderStatus } from '../utils/api';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const { data } = await getOrders();
    setOrders(data);
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusUpdate = async (id, status, paymentStatus) => {
    try {
      await updateOrderStatus(id, { status, paymentStatus });
      toast.success('Order updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>Bristin Admin</h2>
        <nav style={styles.nav}>
          <Link to="/admin" style={styles.navLink}>Dashboard</Link>
          <Link to="/admin/products" style={styles.navLink}>Products</Link>
          <Link to="/admin/orders" style={styles.navLink}>Orders</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </nav>
      </div>
      <div style={styles.main}>
        <h1 style={styles.title}>Orders</h1>
        {orders.length === 0 ? (
          <p style={styles.empty}>No orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.orderId}>Order ID: {order._id}</span>
                <span style={styles.date}>{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <div style={styles.cardBody}>
                <div>
                  <p><strong>Customer:</strong> {order.customerName}</p>
                  <p><strong>Phone:</strong> {order.customerPhone}</p>
                  <p><strong>Address:</strong> {order.customerAddress}</p>
                  <p><strong>Total:</strong> ₦{order.totalPrice.toLocaleString()}</p>
                </div>
                <div style={styles.controls}>
                  <div style={styles.controlGroup}>
                    <label style={styles.label}>Order Status</label>
                    <select value={order.status} onChange={(e) => handleStatusUpdate(order._id, e.target.value, order.paymentStatus)} style={styles.select}>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                  <div style={styles.controlGroup}>
                    <label style={styles.label}>Payment Status</label>
                    <select value={order.paymentStatus} onChange={(e) => handleStatusUpdate(order._id, order.status, e.target.value)} style={styles.select}>
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>
              </div>
              <div style={styles.items}>
                <strong>Items:</strong>
                {order.items.map((item, index) => (
                  <span key={index} style={styles.item}>
                    {item.product?.name} x{item.quantity} (₦{item.price.toLocaleString()})
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh' },
  sidebar: { width: '240px', backgroundColor: '#1a1a2e', padding: '32px 24px', display: 'flex', flexDirection: 'column' },
  logo: { color: '#fff', fontSize: '1.3rem', marginBottom: '48px' },
  nav: { display: 'flex', flexDirection: 'column', gap: '16px' },
  navLink: { color: '#fff', textDecoration: 'none', fontSize: '1rem' },
  logoutBtn: { backgroundColor: 'transparent', border: '1px solid #fff', color: '#fff', padding: '10px', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', marginTop: '32px' },
  main: { flex: 1, padding: '48px 32px', backgroundColor: '#f9f6f1' },
  title: { fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '32px' },
  empty: { color: '#888', fontSize: '1.1rem' },
  card: { backgroundColor: '#fff', borderRadius: '8px', padding: '24px', marginBottom: '24px', border: '1px solid #e8e2d9' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '16px' },
  orderId: { fontSize: '0.85rem', color: '#888' },
  date: { fontSize: '0.85rem', color: '#888' },
  cardBody: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginBottom: '16px' },
  controls: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  controlGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '0.85rem', color: '#555', fontWeight: 'bold' },
  select: { padding: '10px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '0.95rem', backgroundColor: '#fff' },
  items: { borderTop: '1px solid #e8e2d9', paddingTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  item: { backgroundColor: '#f9f6f1', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem' }
};

export default AdminOrders;