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
// irsen medeellig shalgaad aldaanuudig object helbereer butsaadah punkts
const validate = (step, form) => {
  const error = {};

  if (step === 1) {
    // ner hooson eshiig shalgaad hooson baiwal aldaani massege ywuulna
    if (!form.firstName.trim()) {
      error.firstName = "Нэрээ зөв бичнэ үү";
    }

    if (!form.lastName.trim()) {
      error.lastName = "Овгоо зөв бичнэ үү";
    }

    if (!form.email.trim()) {
      error.email = "Имэйлээ бичнэ үү";
      // @ bhgu eswel . (tseg) bhgu bol email buruu gej uzne ali neg ni unen baiwal aldaani massege ugnu
    } else if (!form.email.includes("@") || !form.email.includes(".")) {
      error.email = "Имэйл хаяг буруу байна";
    }

    if (form.phone.length !== 8) {
      error.phone = "Утасны дугаар 8 оронтой байх ёстой";
    }
  }

  if (step === 2) {
    if (!form.age || Number(form.age) < 1 || Number(form.age) > 120) {
      error.age = "Насаа зөв оруулна уу";
    }

    if (!form.city.trim()) {
      error.city = "Хотоо бичнэ үү";
    }

    if (!form.goal) {
      error.goal = "Зорилгоо сонгоно уу";
    }
  }
  // aldaa olwol error luu butsaana
  return error;
};
// input iin zagwar iig end onooj ugsun
const inputClass =
  "mt-2 w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-lg outline-none focus:border-emerald-500";

// label uudin zagwar iig uund onooj ugsun
const labelClass = "block text-lg font-semibold text-slate-700";
// undsen towchnii zgwar
const primaryBtn =
  "rounded-xl bg-emerald-600 px-8 py-3 text-lg font-semibold text-white hover:bg-emerald-700";
// butsah towchnii zagwar
const secondaryBtn =
  "px-4 py-3 text-lg font-semibold text-slate-600 hover:text-slate-900";

// onChange - input uurchlugduh uyd ajillana bichih uyd shinechilne
// {form, onChange, errors} edgeer ni props uud
function StepContact({ form, onChange, errors }) {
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
            className={inputClass}
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
          )}
        </label>

        <label className={labelClass}>
          Овог
          <input
            name="lastName"
            value={form.lastName}
            onChange={onChange}
            placeholder="Дорж"
            className={inputClass}
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
          )}
        </label>
      </div>

      <label className={labelClass}>
        Имэйл
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="bat@gmail.com"
          className={inputClass}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </label>

      <label className={labelClass}>
        Утас
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="99112233"
          maxLength={8}
          className={inputClass}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
        )}
      </label>
    </div>
  );
}

function StepAbout({ form, onChange, errors }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <label className={labelClass}>
          Нас
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={onChange}
            placeholder="21"
            className={inputClass}
          />
          {errors.age && (
            <p className="mt-1 text-sm text-red-500">{errors.age}</p>
          )}
        </label>

        <label className={labelClass}>
          Хот
          <input
            name="city"
            value={form.city}
            onChange={onChange}
            placeholder="Улаанбаатар"
            className={inputClass}
          />
          {errors.city && (
            <p className="mt-1 text-sm text-red-500">{errors.city}</p>
          )}
        </label>
      </div>

      <fieldset>
        <legend className={labelClass}>Зорилго</legend>

        <div className="mt-2 space-y-3">
          {GOALS.map((goal) => {
            // zorilgo tuhain songolttoi tentsuu esehiig shalgah
            const checked = form.goal === goal.value;

            return (
              <label
                key={goal.value}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 px-5 py-4 text-lg ${
                  // checked ni unen bol nogoon hudal bol saaral bn
                  checked ? "border-emerald-500" : "border-slate-200"
                }`}
              >
                <input
                  // radio neg l songolt songoh bolomjtoi
                  type="radio"
                  name="goal"
                  // songoltiig hadgalah
                  value={goal.value}
                  // songogdson esehig shalgah
                  checked={checked}
                  onChange={onChange}
                  className="h-5 w-5 accent-emerald-600"
                />
                <span>{goal.label}</span>
              </label>
            );
          })}
        </div>

        {errors.goal && (
          <p className="mt-2 text-sm text-red-500">{errors.goal}</p>
        )}
      </fieldset>
    </div>
  );
}
// onEdit - umnuh alhamruu zasahaar shiljih punkts
function StepReview({ form, onEdit }) {
  // find() aar nuhtsuld taarah elementiig oloh
  // jishee ni goals dotroos value ni programmer gesen object iig olno gesen ug
  // herwee oldson object baiwal label iig awna
  const goalLabel = GOALS.find((g) => g.value === form.goal)?.label;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border-2 border-slate-200 p-5">
        <p className="text-xl font-bold">
          {/* ingej bichheer niiluulj haruuldag */}
          {form.lastName} {form.firstName}
        </p>

        <p className="mt-1 text-lg text-slate-500">
          ✉️ {form.email} · 📞 {form.phone}
        </p>

        <button
          type="button"
          // zasah towch darahad 1 gesen utga awna neg gesen utga ni setStep ajillaj step 1 ruu shiljuulne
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
  const [errors, setErrors] = useState({});

  const isLastStep = step === STEPS.length;
  // 3 step stepiig 100 huwiar tootsno
  // ene huwi ni daraa ni progress bar iin urgun bolno
  const progress = (step / STEPS.length) * 100;

  // input iin utga uurchlugduh burd ajillah punkts
  // event bol hereglegchiin hiisen uildliin medeelel
  const handleChange = (event) => {
    const { name, value } = event.target;

    // form state iig shinechleh
    // prev ni umnuh form iin utga
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    // aldaag arilgah
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };
  // daraagin bolon ilgeeh towchtoi holbootoi
  const handleSubmit = (event) => {
    event.preventDefault();
    // validate iig duudad newErrort hdgalah
    const newErrors = validate(step, form);

    setErrors(newErrors);
    // end tegees ih aldaatai bol daraagin uildelruu shiljihguig zaaj ugnu
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    // suulin alham mun eseh
    if (isLastStep) {
      setIsSubmitted(true);
    } else {
      setStep((s) => s + 1);
    }
  };
  // umnuh alham ruu butsaana
  const goBack = () => {
    // aldaani medeellig tsewerlene
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };
  // dahin bugluh deer darhad bugdiig anhnii utga deer ni awaachih
  const startOver = () => {
    setForm(INITIAL_FORM);
    setStep(1);
    setErrors({});
    setIsSubmitted(false);
  };
  // burtgel amjilttai bolson heseg
  if (isSubmitted) {
    return (
      <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow">
        <p className="text-6xl">🎉</p>

        <h2 className="mt-4 text-2xl font-bold">
          Баярлалаа, {form.firstName}!
        </h2>

        <p className="mt-2 text-lg text-slate-500">
          Таны бүртгэл амжилттай хийгдлээ.
        </p>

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
  // burtgel duusaagui baih ued ene hesgiig haruulna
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
          {step === 1 && (
            <StepContact form={form} onChange={handleChange} errors={errors} />
          )}

          {step === 2 && (
            <StepAbout form={form} onChange={handleChange} errors={errors} />
          )}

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
