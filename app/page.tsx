"use client";
import { useState } from "react";
import { api } from "./services/api";
import { useAuth } from "./hooks/useAuth";
import { useRouter } from "next/navigation";
import AuthProvider from "./context/AuthContext";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (isLogin) {
      // LOGIN
      const res = await api.login({
        email: form.email,
        password: form.password,
      });

      const data = await res.json();

      if (res.ok) {
        login(data.token, data.user);
        router.push("/dashboard");
      } else {
        alert("Login failed ❌");
      }
    } else {
      // REGISTER
      const res = await api.register(form);
      const data = await res.json();

      if (res.ok) {
        alert("Registered Successfully ✅");
        setIsLogin(true);
      } else {
        alert("Register failed ❌");
      }
    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80 border p-5 rounded">

        <h2 className="text-xl font-bold">
          {isLogin ? "Login" : "Register"}
        </h2>

        {!isLogin && (
          <>
            <input name="name" placeholder="Name" onChange={handleChange} className="border p-2" />
            <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />
          </>
        )}

        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2" />

        <button className="bg-black text-white p-2">
          {isLogin ? "Login" : "Register"}
        </button>

        <p
          className="text-sm text-blue-500 cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </form>
    </div>
  );
}