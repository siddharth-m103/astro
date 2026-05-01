import type { Metadata } from "next";
import AuthProvider from "./context/AuthContext";
import "./globals.css";
import Navbar from "./components/navbar";

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
            <Navbar/>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}