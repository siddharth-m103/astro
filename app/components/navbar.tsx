"use client";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";
import { api } from "../services/api";

export default function Navbar() {
  const { logout, token } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await api.logout(token);
    logout();
    router.push("/login");
  };

  return (
    <nav>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}