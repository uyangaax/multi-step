"use client";

import { useState } from "react";

const STEPS = ["Холбоо барих", "Таны тухай", "Шалгах"];

const GOALS = [
  { value: "programmer", label: "💼 Программист болох" },
  { value: "business", label: "🚀 Өөрийн бизнес эхлүүлэх" },
  { value: "gaming", label: "🎮 Сонирхлоороо" },
];

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  age: "",
  city: "",
  goal: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg outline-none focus:border-emerald-500";
const labelClass = "block text-lg font-semibold text-slate-700";
const primaryBtn =
  "rounded-xl bg-emerald-600 px-8 py-3 text-lg font-semibold text-white hover:bg-emerald-700";
const secondaryBtn =
  "px-4 py-3 text-lg font-semibold text-slate-600 hover:text-slate-900";

function StepContact({ form, onChange }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <label className={labelClass}>
          Нэр
          <input
            name="firstName"
            value={form.firstName}
            onChange={onChange}
            placeholder="Бат"
            required
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Овог
          <input
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            placeholder="Дорж"
            required
            className={inputClass}
          />
        </label>
      </div>
      <label className={`${labelClass} block`}>
        Имэйл
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="bat@gmail.com"
          required
          className={inputClass}
        />
      </label>
      <label className={`${labelClass} block`}>
        Утас
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="99112233"
          required
          className={inputClass}
        />
      </label>
    </div>
  );
}

function StepAbout({ form, onChange }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <label className={labelClass}>
          Нас
          <input
            name="firstName"
            value={form.firstName}
            onChange={onChange}
            placeholder="Бат"
            required
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Хот
          <input
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            placeholder="Дорж"
            required
            className={inputClass}
          />
        </label>
      </div>
      <fieldset>
        <legend className={labelClass}>Зорилго</legend>
        <div className="mt-2 space-y-3">
          {GOALS.map((goal) => {
            const checked = form.goal === goal.value;
            return (
              <label
                key={goal.value}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 px-5 py-4 text-lg ${
                  checked ? "border-emerald-500" : "border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="goal"
                  value={goal.value}
                  checked={checked}
                  onChange={onChange}
                  required
                  className="h-5 w-5 accent-emerald-600"
                ></input>
                <span>{goal.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
function StepReview({ form, onEdit }) {
  const goalLabel = GOALS.find((g) => g.value === form.goal)?.label;
  return (
    <div className="space-y-4">
      <div className="rounded-xl border-2 border-slate-200 p-5">
        <p className="text-xl font-bold">
          {form.lastName} {form.firstName}
        </p>
        <p className="mt-1 text-lg text-slate-500">
          ✉️ {form.email} · 📞 {form.phone}
        </p>
        <button
          type="button"
          onClick={() => onEdit(1)}
          className="mt-3 font-semibold text-emerald-800 hover:underline"
        >
          Засах
        </button>
      </div>

      <div className="rounded-xl border-2 border-slate-200 p-5">
        <p className="text-xl font-bold">{goalLabel}</p>
        <p className="mt-1 text-lg text-slate-500">
          🎂 {form.age} нас · 📍 {form.city}
        </p>
        <button
          type="button"
          onClick={() => onEdit(2)}
          className="mt-3 font-semibold text-emerald-800 hover:underline"
        >
          Засах
        </button>
      </div>
    </div>
  );
}

export default function RegisterForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isLastStep = step === STEPS.length;
  const progress = (step / STEPS.length) * 100;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isLastStep) {
      setIsSubmitted(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const goBack = () => setStep((s) => Math.max(1, s - 1));

  const startOver = () => {
    setForm(INITIAL_FORM);
    setStep(1);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow">
        <p className="text-6xl">🎉</p>
        <h2 className="mt-4 text-2xl font-bold">
          Баярлалаа, {form.firstName}!
        </h2>
        <button
          type="button"
          onClick={startOver}
          className="mt-6 rounded-xl border-2 border-slate-200 px-5 py-3 font-semibold"
        >
          Дахин бөглөх
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-bold text-slate-900">
        🌲 Pinecone-д бүртгүүлэх
      </h1>
      <p className="mt-2 text-xl text-slate-500">3 алхам · 2 минут</p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl bg-white p-8 shadow-lg"
      >
        <p className="text-xl font-semibold text-slate-600">
          Алхам {step} / {STEPS.length} · {STEPS[step - 1]}
        </p>
        <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-emerald-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-8">
          {step === 1 && <StepContact form={form} onChange={handleChange} />}
          {step === 2 && <StepAbout form={form} onChange={handleChange} />}
          {step === 3 && <StepReview form={form} onEdit={setStep} />}
        </div>

        <div className="mt-10 flex items-center justify-between">
          {step > 1 ? (
            <button type="button" onClick={goBack} className={secondaryBtn}>
              ← Буцах
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className={primaryBtn}>
            {isLastStep ? "Илгээх ✓" : "Дараах →"}
          </button>
        </div>
      </form>
    </div>
  );
}
