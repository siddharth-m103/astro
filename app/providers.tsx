"use client";
import AuthProvider from "./context/AuthContext";

export default function Providers({ children }: any) {
  return <AuthProvider>{children}</AuthProvider>;
}