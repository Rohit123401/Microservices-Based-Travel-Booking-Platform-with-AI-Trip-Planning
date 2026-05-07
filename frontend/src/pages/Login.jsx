import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async () => {
    const res = await API.post("/auth/login", form);
    login(res.data);
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={e => setForm({...form, password: e.target.value})}/>
      <button onClick={submit}>Login</button>
    </div>
  );
}