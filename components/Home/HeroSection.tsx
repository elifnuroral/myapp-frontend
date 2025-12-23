import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between flex-1 px-10 md:px-20 py-10 text-gray-800">
      {/* Sol taraf */}
      <div className="max-w-lg text-center md:text-left">
        <h2 className="text-5xl font-extrabold mb-6 leading-tight text-purple-700">
          Görevlerinizi Kolayca Yönetin 🚀
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Task Manager ile görevlerinizi planlayın, takibini yapın ve
          hedeflerinize ulaşın. Modern, güvenli ve kullanıcı dostu bir deneyim
          sizi bekliyor.
        </p>

        <div className="flex gap-4 justify-center md:justify-start">
          <Link
            href="/login"
            className="px-6 py-3 bg-purple-700 text-white font-semibold rounded-lg hover:bg-purple-800 transition"
          >
            Hemen Giriş Yap
          </Link>
          <Link
            href="/register"
            className="px-6 py-3 border border-purple-700 text-purple-700 font-semibold rounded-lg hover:bg-purple-800 hover:text-white transition"
          >
            Kayıt Ol
          </Link>
        </div>
      </div>

      {/* Sağ taraf buraya görsel ekleyebilirim seçmemiz lazım*/}
      <div className="mt-10 md:mt-0"></div>
    </section>
  );
}
