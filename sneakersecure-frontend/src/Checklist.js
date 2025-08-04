import React from 'react';

const checklistItems = [
  "Check seller reviews carefully.",
  "Always use PayPal Goods & Services for purchase.",
  "Verify sneaker style codes and tags.",
  "Avoid sellers with no return policy.",
  "Use legit-check apps before buying.",
  "Compare the price with market value—if it's too cheap, it's sus.",
  "Ask for clear photos of the box, tags, and soles.",
  "Zoom in to inspect stitching, logo placement, and insole details.",
  "Confirm the SKU on the box matches the one on the shoes.",
  "Check seller’s social media presence and buyer feedback.",
  "Request a timestamped photo to ensure the seller owns the item.",
  "Be cautious of newly created accounts with no history.",
  "Avoid deals that pressure you to act fast or pay instantly.",
  "Ask about the return/refund policy upfront.",
  "Double-check size labels and font accuracy.",
  "Inspect the shoe smell—fakes often smell of glue or chemicals.",
  "Only meet in public places if buying in person.",
  "Trust your gut—if something feels off, walk away.",
  "Save screenshots of all conversations and receipts.",
  "Use sneaker forums or Discord groups for second opinions."
];

function Checklist() {
  return (
    <div style={styles.container}>
      <h2>Secure Sneaker Shopping Checklist</h2>
      <ol>
        {checklistItems.map((item, idx) => (
          <li key={idx} style={{ marginBottom: '10px' }}>{item}</li>
        ))}
      </ol>
      <button style={styles.button} onClick={() => window.print()}>Print Checklist</button>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '700px', margin: 'auto', background: '#fce4ec', borderRadius: '10px', fontFamily: "'Poppins', sans-serif" },
  button: { marginTop: '15px', background: '#f48fb1', border: 'none', color: 'white', padding: '10px', borderRadius: '5px', cursor: 'pointer' },
};

export default Checklist;
