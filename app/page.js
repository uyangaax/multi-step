import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 text-black flex flex-col items-center justify-center gap-8 px-6">
      <h1 className="text-5xl font-bold">multi-step form</h1>

      <div className="flex w-full max-w-md">
        <Link
          href="/register"
          className="flex w-full flex-col gap-1 rounded-xl bg-slate-200 px-6 py-4 font-semibold transition-colors hover:bg-red-700 hover:text-white"
        >
          <span>📝 pinecone-д бүртгүүлэх</span>
          <span className="text-sm font-normal text-slate-500">
            Багшийн demo
          </span>
        </Link>
      </div>

      <div className="flex w-full max-w-md">
        <Link
          href="/tour"
          className="flex w-full flex-col gap-1 rounded-xl bg-slate-200 px-6 py-4 font-semibold transition-colors hover:bg-red-700 hover:text-white"
        >
          <span>✈️ PineTour захиалга</span>
          <span className="text-sm font-normal text-slate-500">
            сурагчдийн даалгаврын хариу
          </span>
        </Link>
      </div>
    </main>
  );
}
