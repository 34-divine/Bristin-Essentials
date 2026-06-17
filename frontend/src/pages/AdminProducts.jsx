import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getProducts, createProduct, deleteProduct } from '../utils/api';
import toast from 'react-hot-toast';

const AdminProducts = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: 'clothing', countInStock: '' });
  const [image, setImage] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchProducts = async () => {
    const { data } = await getProducts();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (image) formData.append('image', image);
      await createProduct(formData);
      toast.success('Product added');
      setForm({ name: '', description: '', price: '', category: 'clothing', countInStock: '' });
      setImage(null);
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to add product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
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
        <div style={styles.header}>
          <h1 style={styles.title}>Products</h1>
          <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
            {showForm ? 'Cancel' : 'Add Product'}
          </button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} style={styles.form}>
            <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required style={styles.input} />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required style={styles.textarea} />
            <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required style={styles.input} />
            <select name="category" value={form.category} onChange={handleChange} style={styles.input}>
              <option value="clothing">Clothing</option>
              <option value="kitchen">Kitchen</option>
            </select>
            <input name="countInStock" type="number" placeholder="Count In Stock" value={form.countInStock} onChange={handleChange} required style={styles.input} />
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} required style={styles.input} />
            <button type="submit" style={styles.submitBtn}>Add Product</button>
          </form>
        )}
        <div style={styles.table}>
          <div style={styles.tableHeader}>
            <span>Image</span>
            <span>Name</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Action</span>
          </div>
          {products.map((product) => (
            <div key={product._id} style={styles.tableRow}>
              <img src={`http://localhost:5000${product.image}`} alt={product.name} style={styles.tableImage} />
              <span>{product.name}</span>
              <span style={styles.capitalize}>{product.category}</span>
              <span>₦{product.price.toLocaleString()}</span>
              <span>{product.countInStock}</span>
              <button onClick={() => handleDelete(product._id)} style={styles.deleteBtn}>Delete</button>
            </div>
          ))}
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' },
  title: { fontSize: '1.8rem', color: '#1a1a2e' },
  addBtn: { backgroundColor: '#1a1a2e', color: '#fff', padding: '12px 24px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' },
  form: { backgroundColor: '#fff', padding: '32px', borderRadius: '8px', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid #e8e2d9' },
  input: { padding: '12px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '1rem', backgroundColor: '#fff' },
  textarea: { padding: '12px 16px', borderRadius: '4px', border: '1px solid #e8e2d9', fontSize: '1rem', minHeight: '80px', resize: 'vertical', backgroundColor: '#fff' },
  submitBtn: { backgroundColor: '#1a1a2e', color: '#fff', padding: '14px', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' },
  table: { backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e8e2d9' },
  tableHeader: { display: 'grid', gridTemplateColumns: '80px 1fr 1fr 1fr 80px 100px', gap: '16px', padding: '16px 24px', backgroundColor: '#1a1a2e', color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' },
  tableRow: { display: 'grid', gridTemplateColumns: '80px 1fr 1fr 1fr 80px 100px', gap: '16px', padding: '16px 24px', alignItems: 'center', borderBottom: '1px solid #e8e2d9' },
  tableImage: { width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' },
  capitalize: { textTransform: 'capitalize' },
  deleteBtn: { backgroundColor: 'transparent', border: '1px solid #1a1a2e', color: '#1a1a2e', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }
};

export default AdminProducts;