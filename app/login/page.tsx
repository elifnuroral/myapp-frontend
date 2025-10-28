"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import InputField from "@/components/InputField";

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
        localStorage.setItem("token", token); //  Token’ı saklıyoruz
        setMessage("✅ Giriş başarılı! Yönlendiriliyorsunuz...");
        setTimeout(() => router.push("/tasks"), 1500); // 1.5 sn sonra /tasks sayfasına git
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Hata:", error.message);
      }
      setMessage("❌ Giriş başarısız. Lütfen bilgileri kontrol edin.");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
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
            placeholder="********"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold rounded-lg py-2 hover:bg-blue-700 transition-all"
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
            className="text-blue-600 font-semibold hover:underline"
          >
            Kayıt Ol
          </Link>
        </p>
      </div>
    </main>
  );
}
