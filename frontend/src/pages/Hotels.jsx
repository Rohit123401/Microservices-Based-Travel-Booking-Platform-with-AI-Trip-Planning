import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HotelCard from "../components/HotelCard";
import axios from "axios";
import "./Hotels.css";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/hotels")
      .then(res => setHotels(res.data))
      .catch(() => {
        // fallback data if backend not ready
        setHotels([
          {
            name: "Taj Hotel",
            location: "Mumbai",
            rating: 4.5,
            price: 8000,
            image: "https://source.unsplash.com/400x300/?hotel"
          },
          {
            name: "Leela Palace",
            location: "Delhi",
            rating: 4.7,
            price: 9500,
            image: "https://source.unsplash.com/400x300/?resort"
          }
        ]);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="hotel-page">
        <h1>Find Best Hotels</h1>

        <div className="grid">
          {hotels.map((h, i) => (
            <HotelCard key={i} hotel={h} />
          ))}
        </div>
      </div>
    </>
  );
}