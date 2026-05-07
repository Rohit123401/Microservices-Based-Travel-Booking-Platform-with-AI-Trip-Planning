import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TransportCard from "../components/TransportCard";
import axios from "axios";
import "./Transport.css";

export default function Transport() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/transport")
      .then(res => setData(res.data))
      .catch(() => {
        // fallback dummy data
        setData([
          { type: "Bus", company: "Volvo", from: "Delhi", to: "Chandigarh", price: 800 },
          { type: "Cab", company: "Uber", from: "Delhi", to: "Agra", price: 2500 }
        ]);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className="transport-page">
        <h1>Transport Services</h1>

        <div className="grid">
          {data.map((t, i) => (
            <TransportCard key={i} item={t} />
          ))}
        </div>
      </div>
    </>
  );
}