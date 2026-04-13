export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-16 sm:py-24">
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="mb-5 text-5xl font-bold text-gray-900 sm:text-6xl">Xin chào! 👋</h1>

        <div className="space-y-2 text-3xl leading-tight text-slate-600 sm:text-4xl">
          <p>
            Họ và tên: <span className="font-bold text-slate-700">PhamThanh Bình</span>
          </p>
          <p>
            MSSV: <span className="font-bold text-slate-700">2212346</span>
          </p>
          <p>Môn: Các công nghệ mới trong PTPM</p>
        </div>

        <div className="mt-10 rounded-xl bg-blue-100 px-10 py-5 text-2xl text-blue-700 sm:text-3xl">
          <p>🚀 Đây là project Next.JS đầu tiên của tôi!</p>
          <p className="mt-2">Mình đang thực hành giao diện theo ảnh mẫu.</p>
        </div>
      </section>
    </main>
  );
}
