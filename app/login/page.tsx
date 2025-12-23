"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import InputField from "@/components/InputField";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  userId: number;
  email: string;
  role: "user" | "admin";
  exp: number;
}

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/login", form);

      if (res.status === 201 || res.status === 200) {
        const token = res.data.access_token;

        // 🔓 JWT decode
        const decoded = jwtDecode<DecodedToken>(token);
        const role = decoded.role;

        // 💾 localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        setMessage("✅ Giriş başarılı! Yönlendiriliyorsunuz...");

        // 🔀 ROLE GÖRE YÖNLENDİRME
        setTimeout(() => {
          if (role === "admin") {
            router.push("/tasks"); // admin ekranı
          } else {
            router.push("/tasks"); // user ekranı (şimdilik aynı)
          }
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Giriş başarısız. Lütfen bilgileri kontrol edin.");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-800">
          Giriş Yap
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <InputField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="ornek@mail.com"
            required
          />

          <InputField
            label="Şifre"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="****"
            required
          />

          <button
            type="submit"
            className="w-full bg-purple-700 text-white font-semibold rounded-lg py-2 hover:bg-purple-800 transition-all"
          >
            Giriş Yap
          </button>
        </form>

        {message && (
          <p className="text-sm text-center mt-3 text-gray-700">{message}</p>
        )}

        <p className="text-sm text-gray-600 mt-5 text-center">
          Hesabın yok mu?{" "}
          <Link
            href="/register"
            className="text-purple-700 font-semibold hover:underline"
          >
            Kayıt Ol
          </Link>
        </p>
      </div>
    </main>
  );
}
