import { useEffect, useState } from "react";
import { getBookings } from "../services/bookingApi";

export default function Booking() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getBookings()
      .then(res => setData(res.data))
      .catch(() => alert("Login required"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Bookings</h1>

      {data.length === 0 && <p>No bookings found</p>}

      {data.map((b, i) => (
        <div key={i} style={{
          border: "1px solid #ddd",
          padding: "10px",
          marginBottom: "10px"
        }}>
          <p><b>Type:</b> {b.type}</p>
          <p><b>Price:</b> ₹{b.price}</p>
          <p><b>Date:</b> {new Date(b.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}