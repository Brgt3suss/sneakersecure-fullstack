import React, { useState } from 'react';

const sneakerPairs = [
  {
    real: "https://i.pinimg.com/originals/17/4a/ea/174aeaad7f2fd372b653a6843240a0d1.jpg",
    fake: "https://i.ytimg.com/vi/U_o-f9usLdc/maxresdefault.jpg",
    correct: "left",
  },
  {
    real: "https://media.karousell.com/media/photos/products/2022/11/7/air_jordan_4_black_canvas_1667837140_2ef1376f_progressive.jpg",
    fake: "https://2app.kicksonfire.com/kofapp/upload/events_images/ipad_air-jordan-4-rare-air-0.png",
    correct: "right",
  },
  {
    real: "https://www.highsnobiety.com/static-assets/thumbor/g1bSbfYSr7y-WmPwietrPxq-CGo=/680x453/www.highsnobiety.com/static-assets/wp-content/uploads/2023/02/22121519/aj3-reimaged1.jpg",
    fake: "https://tse1.mm.bing.net/th/id/OIP.--XM8iIjAaGvoPh5pEEOIwHaGS?pid=ImgDet&w=189&h=160&c=7&dpr=1.4&o=7&rm=3",
    correct: "left",
  }
  // Add more pairs as needed
];

function Gallery() {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState('');

  const pair = sneakerPairs[index];

  const handleGuess = (choice) => {
    if (choice === pair.correct) {
      setMessage("✅ Correct! You spotted the real one!");
    } else {
      setMessage("❌ Oops! That was the fake one.");
    }

    setTimeout(() => {
      setMessage('');
      setIndex((prev) => (prev + 1) % sneakerPairs.length);
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Guess the Real Sneaker 👟</h1>
      <p style={styles.subtitle}>Click on the sneaker you think is real</p>

      <div style={styles.pairContainer}>
        <img
          src={pair.real}
          alt="Left Sneaker"
          style={styles.image}
          onClick={() => handleGuess("left")}
        />
        <img
          src={pair.fake}
          alt="Right Sneaker"
          style={styles.image}
          onClick={() => handleGuess("right")}
        />
      </div>

      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    padding: '40px',
    textAlign: 'center',
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: '#fff0f5',
    minHeight: '100vh'
  },
  title: {
    fontSize: '32px',
    color: '#d81b60',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '18px',
    color: '#6a1b9a',
    marginBottom: '30px'
  },
  pairContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    marginBottom: '20px'
  },
  image: {
    width: '250px',
    height: 'auto',
    cursor: 'pointer',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    transition: 'transform 0.2s',
  },
  message: {
    fontSize: '20px',
    color: '#ad1457',
    fontWeight: 'bold',
  }
};

export default Gallery;
