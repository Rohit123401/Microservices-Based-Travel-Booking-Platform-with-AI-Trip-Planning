import "./TransportCard.css";

export default function TransportCard({ item }) {
  return (
    <div className="transport-card">
      <h3>{item.type} - {item.company}</h3>
      <p>{item.from} → {item.to}</p>
      <p>₹{item.price}</p>
      <button>Book</button>
    </div>
  );
}