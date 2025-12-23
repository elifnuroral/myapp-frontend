"use client"; // Form etkileşimli olduğu için şart!
import { useState } from "react";
import Link from "next/link";
import api from "@/lib/axios"; // Axios bağlantımızı içe aktarıyoruz
import InputField from "@/components/InputField";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // Input alanları değiştikçe state güncelle
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Form gönderildiğinde backend'e istek at
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/register", form);

      if (res.status === 201) {
        setMessage("✅ Kayıt başarılı! Artık giriş yapabilirsiniz.");
        setForm({ name: "", email: "", password: "" }); // formu temizle
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Hata:", error.message);
      }
      setMessage("❌ Kayıt başarısız. Lütfen bilgileri kontrol edin.");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-2xl p-8 w-96">
        <h1 className="text-2xl font-bold text-center mb-6 text-purple-700">
          Kayıt Ol
        </h1>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputField
            label="Ad Soyad"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Elif Nur Oral"
            required
          />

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

          {/* Buton */}
          <button
            type="submit"
            className="w-full bg-purple-700 text-white rounded-lg py-2 hover:bg-purple-800 transition"
          >
            Kayıt Ol
          </button>
        </form>

        {/* Geri bildirim mesajı */}
        {message && (
          <p className="text-sm text-center mt-3 text-gray-700">{message}</p>
        )}

        {/* Alt metin */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Zaten hesabın var mı?{" "}
          <Link
            href="/login"
            className="text-purple-700 font-semibold hover:underline"
          >
            Giriş Yap
          </Link>
        </p>
      </div>
    </main>
  );
}
