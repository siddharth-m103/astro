"use client";
import { useState } from "react";
import { api } from "../services/api";
import { useRouter } from "next/navigation";

export default function Register() {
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

    const res = await api.register(form);
    const data = await res.json();

    if (res.ok) {
      alert("Registered Successfully ✅");
      router.push("/login");
    } else {
      alert(data.message || "Error ❌");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <h2 className="text-xl font-bold">Register</h2>

        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2" />
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />
        <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2" />

        <button className="bg-black text-white p-2">Register</button>
      </form>
    </div>
  );
}