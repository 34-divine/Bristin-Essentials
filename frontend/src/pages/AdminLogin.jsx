import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginAdmin } from '../utils/api';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginAdmin(form);
      login(data);
      toast.success('Welcome back!');
      navigate('/admin');
    } catch (error) {
      toast.error('Invalid credentials');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Bristin Essentials</h1>
        <h2 style={styles.subtitle}>Admin Login</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required style={styles.input} />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required style={styles.input} />
          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#f9f6f1', padding: '48px', borderRadius: '8px', width: '100%', maxWidth: '400px', textAlign: 'center' },
  title: { color: '#1a1a2e', fontSize: '1.5rem', marginBottom: '8px' },
  subtitle: { color: '#555', fontSize: '1.2rem', marginBottom: '32px' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  input: { padding: '12px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '1rem', backgroundColor: '#fff' },
  button: { backgroundColor: '#1a1a2e', color: '#fff', padding: '14px', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }
};

export default AdminLogin;