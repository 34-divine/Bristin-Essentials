import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOrders, getProducts } from '../utils/api';

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ orders: 0, products: 0, revenue: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [ordersRes, productsRes] = await Promise.all([getOrders(), getProducts()]);
      const revenue = ordersRes.data.reduce((acc, order) => acc + order.totalPrice, 0);
      setStats({ orders: ordersRes.data.length, products: productsRes.data.length, revenue });
    };
    fetchStats();
  }, []);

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
        <h1 style={styles.title}>Welcome, {admin?.name}</h1>
        <div style={styles.cards}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Total Orders</h3>
            <p style={styles.cardValue}>{stats.orders}</p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Total Products</h3>
            <p style={styles.cardValue}>{stats.products}</p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Total Revenue</h3>
            <p style={styles.cardValue}>₦{stats.revenue.toLocaleString()}</p>
          </div>
        </div>
        <div style={styles.actions}>
          <Link to="/admin/products" style={styles.actionBtn}>Manage Products</Link>
          <Link to="/admin/orders" style={styles.actionBtn}>Manage Orders</Link>
        </div>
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
  cards: { display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '48px' },
  card: { backgroundColor: '#fff', padding: '32px', borderRadius: '8px', flex: 1, minWidth: '180px', textAlign: 'center', border: '1px solid #e8e2d9' },
  cardTitle: { color: '#888', fontSize: '0.95rem', marginBottom: '8px' },
  cardValue: { color: '#1a1a2e', fontSize: '2rem', fontWeight: 'bold' },
  actions: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  actionBtn: { backgroundColor: '#1a1a2e', color: '#fff', padding: '14px 32px', borderRadius: '4px', textDecoration: 'none', fontSize: '1rem', fontWeight: 'bold' }
};

export default AdminDashboard;