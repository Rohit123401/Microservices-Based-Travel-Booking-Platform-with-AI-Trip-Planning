import Navbar from "../components/Navbar";
import SearchTabs from "../components/SearchTabs";
import FlightCard from "../components/FlightCard";
import axios from "axios";
import { useEffect, useState } from "react";
import "./Home.css";

export default function Home() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/search")
      .then(res => setFlights(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Book Flights, Hotels & More</h1>
      </div>

      <SearchTabs />

      <div className="grid">
        {flights.map((f, i) => (
          <FlightCard key={i} flight={f} />
        ))}
      </div>
    </>
  );
}