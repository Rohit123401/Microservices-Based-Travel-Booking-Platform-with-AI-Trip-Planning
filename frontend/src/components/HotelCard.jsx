import "./HotelCard.css";

export default function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt="hotel" />
      <h3>{hotel.name}</h3>
      <p>{hotel.location}</p>
      <p>⭐ {hotel.rating}</p>
      <p className="price">₹{hotel.price}/night</p>
      <button>Book Now</button>
    </div>
  );
}