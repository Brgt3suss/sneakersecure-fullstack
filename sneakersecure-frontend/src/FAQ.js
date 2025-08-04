import React from 'react';

const faqs = [
  { question: "Can I trust eBay sneakers?", answer: "Only buy from verified sellers with good reviews and ask for authentication proof." },
  { question: "How do I report a scam?", answer: "Contact the marketplace support and report fake listings or fraudulent sellers immediately." },
  { question: "What apps can I use for legit checks?", answer: "Apps like CheckCheck and LegitGrails can help verify sneaker authenticity." },
  { question: "How do I spot fake Nike sneakers?", answer: "Check stitching quality, insole logos, box label font, and always verify the SKU number." },
  { question: "Is StockX 100% legit?", answer: "StockX is trusted, but mistakes happen—double-check your pair upon arrival for peace of mind." },
  { question: "What’s the safest payment method?", answer: "Use PayPal Goods & Services or credit cards for buyer protection—avoid bank transfers." },
  { question: "Can fakes come with receipts?", answer: "Yes, scammers can forge receipts—don’t rely only on them. Check other signs too." },
  { question: "Are replica sneakers illegal?", answer: "Yes, replicas violate copyright laws and selling them can have legal consequences." },
  { question: "What’s the return policy on resell sites?", answer: "Most resell platforms have strict no-return policies unless the product is proven fake." },
  { question: "Should I trust Instagram sellers?", answer: "Only buy from sellers with strong proof of legitimacy, reviews, and customer feedback." },
  { question: "Do fake shoes smell different?", answer: "Yes, fakes often have a strong glue or plastic smell. Authentic pairs smell more neutral." },
  { question: "Are Yeezys commonly faked?", answer: "Yes, Yeezys are one of the most faked sneakers. Use legit check services before buying." },
  { question: "What’s the most reliable legit check method?", answer: "A professional legit check app or in-person check by an expert is the most reliable." }
];


function FAQ() {
  return (
    <div style={styles.container}>
      <h2>Frequently Asked Questions</h2>
      {faqs.map((faq, idx) => (
        <div key={idx} style={{ marginBottom: '20px' }}>
          <h4>{faq.question}</h4>
          <p>{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '700px', margin: 'auto', background: '#fce4ec', borderRadius: '10px', fontFamily: "'Poppins', sans-serif" },
};

export default FAQ;
