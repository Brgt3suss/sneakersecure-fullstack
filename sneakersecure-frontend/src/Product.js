import React from 'react';
import './Product.css';

function Product() {
  const products = [
  {
    name: "Air Jordan 1 Retro",
    img: "https://cdn.flightclub.com/2200/TEMPLATE/320142/1.jpg",  // works
    legit: true,
  },
  {
    name: "Yeezy Boost 350 V2",
    img: "https://th.bing.com/th/id/OIP.nCBwn4zeBs1XpcDY7SSeLQHaFR?rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3https://images.stockx.com/images/adidas-Yeezy-Boost-350-V2-Core-Black-Product.jpg",
    legit: true,
  },
  {
    name: "Travis Scott AJ1",
    img: "https://th.bing.com/th/id/R.a33f04cbe301600a249db3d48ba263e6?rik=vNHydwIhiSDXcA&pid=ImgRaw&r=0",
  }
];


  return (
    <div className="product-page">
      <h1>👟 Welcome to SneakerSecure</h1>
      <p>Compare, Verify & Avoid Scams.</p>
      <div className="product-grid">
        {products.map((p, index) => (
          <div className={`sneaker-card ${p.legit ? "legit" : "fake"}`} key={index}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <span>{p.legit ? "✅ Legit" : "❌ Fake"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;


