const Footer = () => {
  const whatsappNumber = '2348000000000';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer style={styles.footer}>
      <div style={styles.content}>
        <div>
          <h3 style={styles.logo}>Bristin Essentials</h3>
          <p style={styles.text}>Quality clothing and kitchen essentials delivered to you.</p>
        </div>
        <div>
          <h4 style={styles.heading}>Contact Us</h4>
          <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.whatsapp}>
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <p style={styles.copy}>© 2024 Bristin Essentials. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '40px 32px 20px'
  },
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '24px',
    marginBottom: '24px'
  },
  logo: {
    color: '#fff',
    fontSize: '1.3rem',
    marginBottom: '8px'
  },
  text: {
    color: '#aaa',
    fontSize: '0.9rem'
  },
  heading: {
    marginBottom: '8px',
    color: '#fff'
  },
  whatsapp: {
    color: '#25D366',
    textDecoration: 'none',
    fontSize: '0.95rem'
  },
  copy: {
    textAlign: 'center',
    color: '#aaa',
    fontSize: '0.85rem',
    borderTop: '1px solid #333',
    paddingTop: '16px'
  }
};

export default Footer;