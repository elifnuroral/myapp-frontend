"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">
      <Link href="/" className="text-2xl font-extrabold text-purple-700">
        Task<span className="text-gray-700">Manager</span>
      </Link>

      <div className="flex gap-4">
        {/* Giriş sayfasındayken "Kayıt Ol" butonu */}
        {pathname !== "/login" && (
          <Link
            href="/login"
            className="px-4 py-2 text-purple-700 border border-purple-800 rounded-lg hover:bg-purple-800 hover:text-white transition"
          >
            Giriş Yap
          </Link>
        )}

        {/* Kayıt sayfasındayken "Giriş Yap" butonu */}
        {pathname !== "/register" && (
          <Link
            href="/register"
            className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
          >
            Kayıt Ol
          </Link>
        )}
      </div>
    </nav>
  );
}
