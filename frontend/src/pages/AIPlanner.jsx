import { useState } from "react";
import axios from "axios";
import "./AIPlanner.css";

export default function AIPlanner() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = async () => {
    const res = await axios.post("http://localhost:5000/api/ai", { msg });
    setChat([...chat, { user: msg, bot: res.data.reply }]);
    setMsg("");
  };

  return (
    <div className="chat">
      {chat.map((c, i) => (
        <div key={i}>
          <p><b>You:</b> {c.user}</p>
          <p><b>AI:</b> {c.bot}</p>
        </div>
      ))}
      <input value={msg} onChange={e => setMsg(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}