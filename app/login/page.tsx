"use client";
import { useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    const res = await api.login({ email, password });
    const data = await res.json();

    // 👇 token depends on API response
    const token = data.token;

    login(token, data.user);
    router.push("/dashboard");
  };

  return (
    <>
      <input onChange={(e)=>setEmail(e.target.value)} />
      <input type="password" onChange={(e)=>setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </>
  );
}