import TourBooking from "./TourBooking";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-bold text-slate-900">
        ✈️ PineTour захиалга
      </h1>
      <p className="mt-2 text-lg text-slate-500">3 алхамтай form</p>
      <div className="mt-8">
        <TourBooking />
      </div>
    </main>
  );
}
