"use client";

import { useEffect, useState } from "react";
import { TOURS } from "./tours";

const STORAGE_KEY = "tour-booking";
const STEPS = ["Аялал", "Аялагч", "Баталгаажуулах"];

const INITIAL_BOOKING = {
  tourId: "",
  date: "",
  fullName: "",
  phone: "",
  people: "1",
};

const validate = (step, booking) => {
  const errors = {};

  if (step === 1) {
    if (!booking.tourId) errors.tourId = "Аяллаа сонгоно уу";
    if (!booking.date) errors.date = "Явах өдрөө сонгоно уу";
  }

  if (step === 2) {
    if (!booking.fullName.trim()) errors.fullName = "Овог нэрээ бичнэ үү";
    if (booking.phone.length !== 8)
      errors.phone = "Утасны дугаар 8 оронтой байх ёстой";

    const people = Number(booking.people);
    if (!Number.isInteger(people) || people < 1 || people > 10) {
      errors.people = "1–10 хүн";
    }
  }

  return errors;
};

const inputClass = (error) =>
  `mt-2 w-full rounded-xl border-2 px-4 py-3 text-lg outline-none ${
    error ? "border-red-500" : "border-slate-200 focus:border-emerald-500"
  }`;

function ErrorText({ children }) {
  if (!children) return null;
  return <span className="mt-1 block text-sm text-red-600">{children}</span>;
}

function StepTour({ booking, errors, onChange }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-lg font-semibold text-slate-700">
          Аяллаа сонгоно уу
        </p>
        <div className="mt-2 space-y-3">
          {TOURS.map((tour) => {
            const checked = booking.tourId === tour.id;
            return (
              <label
                key={tour.id}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 px-5 py-4 text-lg ${
                  checked
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="tourId"
                  value={tour.id}
                  checked={checked}
                  onChange={onChange}
                  className="h-5 w-5 accent-emerald-600"
                />
                <span className="flex-1">
                  {tour.emoji} {tour.name}
                </span>
                <span className="text-sm text-slate-500">
                  {tour.days} хоног · {tour.price.toLocaleString("en-US")}₮
                </span>
              </label>
            );
          })}
        </div>
        <ErrorText>{errors.tourId}</ErrorText>
      </div>

      <label className="block text-lg font-semibold text-slate-700">
        Явах өдөр
        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={onChange}
          className={inputClass(errors.date)}
        />
        <ErrorText>{errors.date}</ErrorText>
      </label>
    </div>
  );
}

function StepTraveler({ booking, errors, onChange, passport, onPassport }) {
  return (
    <div className="space-y-6">
      <label className="block text-lg font-semibold text-slate-700">
        Овог нэр
        <input
          name="fullName"
          value={booking.fullName}
          onChange={onChange}
          placeholder="Бат Дорж"
          className={inputClass(errors.fullName)}
        />
        <ErrorText>{errors.fullName}</ErrorText>
      </label>

      <label className="block text-lg font-semibold text-slate-700">
        Утас
        <input
          type="tel"
          name="phone"
          value={booking.phone}
          onChange={onChange}
          placeholder="99112233"
          maxLength={8}
          className={inputClass(errors.phone)}
        />
        <ErrorText>{errors.phone}</ErrorText>
      </label>

      <label className="block text-lg font-semibold text-slate-700">
        Хүний тоо
        <input
          type="number"
          name="people"
          min="1"
          max="10"
          value={booking.people}
          onChange={onChange}
          className={inputClass(errors.people)}
        />
        <ErrorText>{errors.people}</ErrorText>
      </label>

      <div>
        <p className="text-lg font-semibold text-slate-700">
          Паспортын зураг (заавал биш)
        </p>
        <input
          type="file"
          accept="image/*"
          onChange={onPassport}
          className="mt-2 block w-full text-base"
        />
        {passport && (
          <img
            src={passport}
            alt="Паспорт"
            className="mt-3 h-40 rounded-xl border border-slate-200 object-cover"
          />
        )}
      </div>
    </div>
  );
}

function StepConfirm({ booking, tour, passport, onEdit }) {
  const total = tour ? tour.price * Number(booking.people) : 0;

  return (
    <div className="space-y-4">
      <section className="rounded-xl border-2 border-slate-200 p-5">
        <p className="text-xl font-bold">
          {tour?.emoji} {tour?.name}
        </p>
        <p className="mt-1 text-lg text-slate-500">
          📅 {booking.date} · {tour?.days} хоног
        </p>
        <button
          type="button"
          onClick={() => onEdit(1)}
          className="mt-3 font-semibold text-emerald-700 hover:underline"
        >
          Засах
        </button>
      </section>

      <section className="rounded-xl border-2 border-slate-200 p-5">
        <p className="text-xl font-bold">👤 {booking.fullName}</p>
        <p className="mt-1 text-lg text-slate-500">
          📞 {booking.phone} · 👥 {booking.people} хүн
        </p>
        <button
          type="button"
          onClick={() => onEdit(2)}
          className="mt-3 font-semibold text-emerald-700 hover:underline"
        >
          Засах
        </button>
        {passport && (
          <img
            src={passport}
            alt="Паспорт"
            className="mt-4 h-24 rounded-lg border border-slate-200 object-cover"
          />
        )}
      </section>

      <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-5 text-xl font-bold">
        <span>Нийт үнэ</span>
        <span>{total.toLocaleString("en-US")}₮</span>
      </div>
    </div>
  );
}

export default function TourBooking() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState(INITIAL_BOOKING);
  const [errors, setErrors] = useState({});
  const [isBooked, setIsBooked] = useState(false);
  const [passport, setPassport] = useState("");

  // Refresh хийсний дараа хариултуудыг localStorage-оос сэргээнэ
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setBooking(JSON.parse(saved));
  }, []);

  // Зургийн түр blob хаяг санах ойг чөлөөлөх
  useEffect(() => {
    return () => {
      if (passport) URL.revokeObjectURL(passport);
    };
  }, [passport]);

  const tour = TOURS.find((item) => item.id === booking.tourId);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...booking, [name]: value };
    setBooking(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setErrors({ ...errors, [name]: "" });
  };

  const handlePassport = (event) => {
    const file = event.target.files[0];
    if (file) setPassport(URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (step === 3) {
      localStorage.removeItem(STORAGE_KEY);
      setIsBooked(true);
      return;
    }

    const newErrors = validate(step, booking);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep(step + 1);
  };

  const goBack = () => {
    setErrors({});
    setStep(step - 1);
  };

  const goTo = (target) => {
    setErrors({});
    setStep(target);
  };

  const startOver = () => {
    setBooking(INITIAL_BOOKING);
    setStep(1);
    setErrors({});
    setPassport("");
    setIsBooked(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  if (isBooked) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-lg">
        <p className="text-6xl">{tour?.emoji}</p>
        <h2 className="mt-4 text-2xl font-bold">Захиалга баталгаажлаа! 🎉</h2>
        <p className="mt-2 text-lg text-slate-600">
          {booking.fullName}, {booking.date}-нд {tour?.name} руу аялна.
        </p>
        <button
          type="button"
          onClick={startOver}
          className="mt-6 rounded-xl border-2 border-slate-200 px-5 py-3 font-semibold"
        >
          Шинэ захиалга
        </button>
      </div>
    );
  }

  const isLastStep = step === STEPS.length;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-8 shadow-lg"
    >
      <div className="flex gap-2">
        {STEPS.map((name, i) => {
          const n = i + 1;
          return (
            <div key={name} className="flex-1">
              <div
                className={`h-2 rounded-full ${
                  n <= step ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
              <p
                className={`mt-2 text-sm ${
                  n === step ? "font-bold text-slate-900" : "text-slate-500"
                }`}
              >
                {n}. {name}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        {step === 1 && (
          <StepTour booking={booking} errors={errors} onChange={handleChange} />
        )}
        {step === 2 && (
          <StepTraveler
            booking={booking}
            errors={errors}
            onChange={handleChange}
            passport={passport}
            onPassport={handlePassport}
          />
        )}
        {step === 3 && (
          <StepConfirm
            booking={booking}
            tour={tour}
            passport={passport}
            onEdit={goTo}
          />
        )}
      </div>

      <div className="mt-10 flex items-center justify-between">
        {step > 1 ? (
          <button
            type="button"
            onClick={goBack}
            className="px-4 py-3 text-lg font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Буцах
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="rounded-xl bg-emerald-600 px-8 py-3 text-lg font-semibold text-white hover:bg-emerald-700"
        >
          {isLastStep ? "Захиалах ✓" : "Дараах →"}
        </button>
      </div>
    </form>
  );
}
