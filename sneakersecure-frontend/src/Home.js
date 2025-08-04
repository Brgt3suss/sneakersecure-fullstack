// Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoePrints, FaExclamationTriangle, FaClipboardCheck, FaQuestionCircle } from 'react-icons/fa';

function Home() {
  const styles = {
    container: {
      textAlign: 'center',
      marginTop: '50px',
      fontFamily: "'Poppins', sans-serif",
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8bbd0e1, #880e4f)',
      padding: '40px',
      backgroundImage: `url('https://www.creativefabrica.com/wp-content/uploads/2024/03/22/Shoe-Mockup-Picture-Graphics-93886079-1.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      textShadow: '0 0 5px rgba(44, 13, 13, 0.7)',
    },
    nav: {
      display: 'flex',
      justifyContent: 'center',
      gap: '30px',
      marginTop: '30px',
      flexWrap: 'wrap',
    },
    link: {
      color: '#1d0408ff',
      textDecoration: 'none',
      fontWeight: 'bold',
      fontSize: '18px',
      padding: '12px 24px',
      borderRadius: '12px',
      backgroundColor: 'rgba(72, 21, 78, 0.3)',
      boxShadow: '0 2px 8px rgba(68, 18, 77, 0.3)',
      transition: 'background-color 0.3s ease',
    },
  };

  return (
    <div style={styles.container}>
      <h1>Welcome to SneakerSecure</h1>
      <p>Your trusted guide to avoid fake sneakers and scams.</p>
      <p style={{ fontStyle: 'italic', fontSize: '16px', marginTop: '15px', color: '#280526ff' }}>
        "Step up your sneaker game — avoid fakes with confidence!"
      </p>

      <nav style={styles.nav}>
        <Link
          style={styles.link}
          to="/gallery"
          onMouseEnter={e => (e.target.style.backgroundColor = 'rgba(199, 111, 174, 0.6)')}
          onMouseLeave={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.3)')}
        >
          <FaShoePrints style={{ marginRight: '8px' }} />
          Fake vs Real Gallery
        </Link>

        <Link
          style={styles.link}
          to="/scam-alerts"
          onMouseEnter={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.6)')}
          onMouseLeave={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.3)')}
        >
          <FaExclamationTriangle style={{ marginRight: '8px' }} />
          Scam Alerts
        </Link>

        <Link
          style={styles.link}
          to="/checklist"
          onMouseEnter={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.6)')}
          onMouseLeave={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.3)')}
        >
          <FaClipboardCheck style={{ marginRight: '8px' }} />
          Shopping Checklist
        </Link>

        <Link
          style={styles.link}
          to="/faq"
          onMouseEnter={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.6)')}
          onMouseLeave={e => (e.target.style.backgroundColor = 'rgba(0,0,0,0.3)')}
        >
          <FaQuestionCircle style={{ marginRight: '8px' }} />
          FAQ
        </Link>
      </nav>
    </div>
  );
}

export default Home;
