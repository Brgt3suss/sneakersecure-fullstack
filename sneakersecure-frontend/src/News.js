import React from 'react';

function News() {
  const newsItems = [
    {
      title: "Nike Air Max Restock Alert!",
      date: "August 1, 2025",
      content: "Nike confirmed a restock of the Air Max 97 OG next week. Be cautious of fake early links sent via SMS or Instagram DMs."
    },
    {
      title: "Beware of TikTok Hype Scams",
      date: "July 25, 2025",
      content: "Scammers are creating fake sneaker pages using TikTok trends. Avoid sending payments through friends and family options."
    },
    {
      title: "GOAT Launches 'Verify in Hand' Program",
      date: "July 15, 2025",
      content: "GOAT announced its new program to verify sneakers using real-time photos. This will reduce fake listings and improve buyer safety."
    }
  ];

  return (
    <div style={{ padding: "30px", fontFamily: "Arial", color: "#4A148C" }}>
      <h2 style={{ color: "#D81B60" }}>Sneaker News 📰</h2>
      {newsItems.map((item, index) => (
        <div key={index} style={{ marginBottom: "25px", borderBottom: "1px solid #ccc", paddingBottom: "15px" }}>
          <h3>{item.title}</h3>
          <p style={{ fontSize: "14px", color: "#777" }}>{item.date}</p>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  );
}

export default News;
