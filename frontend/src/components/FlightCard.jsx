import "./FlightCard.css";

export default function FlightCard({ flight }) {
  return (
    <div className="card">
      <h3>{flight.from} → {flight.to}</h3>
      <p>₹{flight.price}</p>
      <button>Book</button>
    </div>
  );
}