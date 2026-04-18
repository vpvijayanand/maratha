"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const STEPS = [
  { num: 1, title: "அடிப்படை", titleEn: "Basic Details" },
  { num: 2, title: "உடல்", titleEn: "Physical Details" },
  { num: 3, title: "தொழில்", titleEn: "Career" },
  { num: 4, title: "கல்வி", titleEn: "Education" },
  { num: 5, title: "குடும்பம்", titleEn: "Family" },
  { num: 6, title: "இடம்", titleEn: "Location" },
  { num: 7, title: "ஜோதிடம்", titleEn: "Astrology" },
  { num: 8, title: "எதிர்பார்ப்பு", titleEn: "Expectations" },
];

const COMPLEXIONS = [
  { value: "fair", label: "Fair / சிகப்பு" },
  { value: "wheatish", label: "Wheatish / மாநிறம்" },
  { value: "dark", label: "Dark / கருப்பு" },
];
const FOOD_PREFS = [
  { value: "vegetarian", label: "Vegetarian / சைவம்" },
  { value: "non_vegetarian", label: "Non-Vegetarian / அசைவம்" },
  { value: "eggetarian", label: "Eggetarian / முட்டை சைவம்" },
];
const EMPLOYMENT_TYPES = [
  { value: "salaried", label: "Salaried / சம்பளம்" },
  { value: "business", label: "Business / வணிகம்" },
  { value: "self_employed", label: "Self-Employed / சுயதொழில்" },
  { value: "student", label: "Student / மாணவர்" },
  { value: "not_working", label: "Not Working / வேலையில்லை" },
];
const FAMILY_TYPES = [
  { value: "joint", label: "Joint Family / கூட்டுக் குடும்பம்" },
  { value: "nuclear", label: "Nuclear Family / தனிக் குடும்பம்" },
];
const FAMILY_STATUS = [
  { value: "middle_class", label: "Middle Class / நடுத்தர வகுப்பு" },
  { value: "upper_middle", label: "Upper Middle / மேல் நடுத்தர" },
  { value: "affluent", label: "Affluent / வசதியான" },
];
const FAMILY_VALUES = [
  { value: "orthodox", label: "Orthodox / பழமையான" },
  { value: "moderate", label: "Moderate / மிதமான" },
  { value: "liberal", label: "Liberal / தாராளமான" },
];
const RELOCATE_OPTIONS = [
  { value: "yes", label: "Yes / ஆம்" },
  { value: "no", label: "No / இல்லை" },
  { value: "open", label: "Open / திறந்த மனம்" },
];

const RASIS_LIST = [
  "மேஷம் (Aries)", "ரிஷபம் (Taurus)", "மிதுனம் (Gemini)", "கடகம் (Cancer)",
  "சிம்மம் (Leo)", "கன்னி (Virgo)", "துலாம் (Libra)", "விருச்சிகம் (Scorpio)",
  "தனுசு (Sagittarius)", "மகரம் (Capricorn)", "கும்பம் (Aquarius)", "மீனம் (Pisces)",
];
const NATCHATHIRAMS = [
  "அஸ்வினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிஷம்",
  "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்",
  "பூரம்", "உத்திரம்", "ஹஸ்தம்", "சித்திரை", "சுவாதி",
  "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்",
  "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்",
  "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி",
];

function InputField({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1 text-[var(--color-text)]">{label}</label>
      <input
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px] bg-white"
      />
    </div>
  );
}

function SelectField({ label, options, ...props }: { label: string; options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1 text-[var(--color-text)]">{label}</label>
      <select
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[48px] bg-white"
      >
        <option value="">தேர்ந்தெடுக்கவும்...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({ label, ...props }: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1 text-[var(--color-text)]">{label}</label>
      <textarea
        {...props}
        className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] focus:border-[var(--color-primary)] focus:outline-none text-base min-h-[100px] bg-white"
      />
    </div>
  );
}

export default function ProfileCreatePage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Record<string, any>>({
    motherTongue: "Tamil",
    religion: "Hindu",
    minimumMatch: 6,
  });

  const update = (field: string, value: any) => setForm({ ...form, [field]: value });

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">👤 அடிப்படை விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Basic Details</p>
            <InputField label="முழு பெயர் (Full Name)" type="text" value={form.fullName || ""} onChange={(e) => update("fullName", e.target.value)} />
            <SelectField label="பாலினம் (Gender)" options={[{ value: "male", label: "Male / ஆண்" }, { value: "female", label: "Female / பெண்" }]} value={form.gender || ""} onChange={(e) => update("gender", e.target.value)} />
            <InputField label="பிறந்த தேதி (Date of Birth)" type="date" value={form.dob || ""} onChange={(e) => update("dob", e.target.value)} />
            <SelectField label="திருமண நிலை (Marital Status)" options={[{ value: "never_married", label: "Never Married / திருமணமாகாதவர்" }, { value: "divorced", label: "Divorced / விவாகரத்து" }, { value: "widowed", label: "Widowed / விதவை/விதுரர்" }]} value={form.maritalStatus || ""} onChange={(e) => update("maritalStatus", e.target.value)} />
            <InputField label="தாய்மொழி (Mother Tongue)" type="text" value={form.motherTongue || ""} onChange={(e) => update("motherTongue", e.target.value)} />
            <InputField label="மதம் (Religion)" type="text" value={form.religion || ""} onChange={(e) => update("religion", e.target.value)} />
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">📏 உடல் விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Physical Details</p>
            <InputField label="உயரம் (Height in cm)" type="number" value={form.heightCm || ""} onChange={(e) => update("heightCm", e.target.value)} placeholder="165" />
            <InputField label="எடை (Weight in kg)" type="number" value={form.weightKg || ""} onChange={(e) => update("weightKg", e.target.value)} placeholder="65" />
            <SelectField label="நிறம் (Complexion)" options={COMPLEXIONS} value={form.complexion || ""} onChange={(e) => update("complexion", e.target.value)} />
            <SelectField label="உணவு முன்னுரிமை (Food Preference)" options={FOOD_PREFS} value={form.foodPreference || ""} onChange={(e) => update("foodPreference", e.target.value)} />
            <InputField label="உடல் வகை (Body Type - optional)" type="text" value={form.bodyType || ""} onChange={(e) => update("bodyType", e.target.value)} />
            <InputField label="உடல் ஊனம் (Disability - optional)" type="text" value={form.disability || ""} onChange={(e) => update("disability", e.target.value)} />
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">💼 தொழில் விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Career Details</p>
            <SelectField label="வேலை வகை (Employment Type)" options={EMPLOYMENT_TYPES} value={form.employmentType || ""} onChange={(e) => update("employmentType", e.target.value)} />
            <InputField label="நிறுவனம் (Company/Business Name)" type="text" value={form.companyName || ""} onChange={(e) => update("companyName", e.target.value)} />
            <InputField label="பதவி (Designation/Role)" type="text" value={form.designation || ""} onChange={(e) => update("designation", e.target.value)} />
            <InputField label="வேலை இடம் (Work Location)" type="text" value={form.workLocation || ""} onChange={(e) => update("workLocation", e.target.value)} />
            <SelectField label="வருடாந்திர வருமானம் (Annual Income)" options={[
              { value: "below_3l", label: "Below ₹3 Lakh" },
              { value: "3l_5l", label: "₹3–5 Lakh" },
              { value: "5l_10l", label: "₹5–10 Lakh" },
              { value: "10l_20l", label: "₹10–20 Lakh" },
              { value: "20l_50l", label: "₹20–50 Lakh" },
              { value: "above_50l", label: "Above ₹50 Lakh" },
            ]} value={form.annualIncome || ""} onChange={(e) => update("annualIncome", e.target.value)} />
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">🎓 கல்வி விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Education Details</p>
            <SelectField label="உயர்ந்த தகுதி (Highest Qualification)" options={[
              { value: "10th", label: "10th / SSLC" },
              { value: "12th", label: "12th / HSC" },
              { value: "diploma", label: "Diploma" },
              { value: "bachelors", label: "Bachelor's Degree" },
              { value: "masters", label: "Master's Degree" },
              { value: "phd", label: "PhD / Doctorate" },
              { value: "professional", label: "Professional (CA/MBBS/LLB)" },
            ]} value={form.qualification || ""} onChange={(e) => update("qualification", e.target.value)} />
            <InputField label="படிப்பு துறை (Field of Study)" type="text" value={form.fieldOfStudy || ""} onChange={(e) => update("fieldOfStudy", e.target.value)} />
            <InputField label="கல்வி நிலையம் (Institution Name)" type="text" value={form.institution || ""} onChange={(e) => update("institution", e.target.value)} />
            <InputField label="பட்டம் பெற்ற ஆண்டு (Graduation Year)" type="number" value={form.gradYear || ""} onChange={(e) => update("gradYear", e.target.value)} placeholder="2020" />
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">👨‍👩‍👧‍👦 குடும்ப விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Family Details</p>
            <SelectField label="குடும்ப வகை (Family Type)" options={FAMILY_TYPES} value={form.familyType || ""} onChange={(e) => update("familyType", e.target.value)} />
            <InputField label="தந்தை பெயர் (Father's Name)" type="text" value={form.fatherName || ""} onChange={(e) => update("fatherName", e.target.value)} />
            <InputField label="தந்தை தொழில் (Father's Occupation)" type="text" value={form.fatherOccupation || ""} onChange={(e) => update("fatherOccupation", e.target.value)} />
            <InputField label="தாய் பெயர் (Mother's Name)" type="text" value={form.motherName || ""} onChange={(e) => update("motherName", e.target.value)} />
            <InputField label="தாய் தொழில் (Mother's Occupation)" type="text" value={form.motherOccupation || ""} onChange={(e) => update("motherOccupation", e.target.value)} />
            <InputField label="உடன்பிறப்புகள் (Siblings - description)" type="text" value={form.siblings || ""} onChange={(e) => update("siblings", e.target.value)} />
            <SelectField label="குடும்ப நிலை (Family Status)" options={FAMILY_STATUS} value={form.familyStatus || ""} onChange={(e) => update("familyStatus", e.target.value)} />
            <SelectField label="குடும்ப மதிப்புகள் (Family Values)" options={FAMILY_VALUES} value={form.familyValues || ""} onChange={(e) => update("familyValues", e.target.value)} />
          </div>
        );
      case 6:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">🌍 இருப்பிட விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Location Details</p>
            <InputField label="நாடு (Country)" type="text" value={form.country || "India"} onChange={(e) => update("country", e.target.value)} />
            <InputField label="மாநிலம் (State)" type="text" value={form.state || ""} onChange={(e) => update("state", e.target.value)} />
            <InputField label="நகரம் (City)" type="text" value={form.city || ""} onChange={(e) => update("city", e.target.value)} />
            <InputField label="பகுதி (Area/Locality)" type="text" value={form.area || ""} onChange={(e) => update("area", e.target.value)} />
            <InputField label="சொந்த ஊர் (Native Place)" type="text" value={form.nativePlace || ""} onChange={(e) => update("nativePlace", e.target.value)} />
            <SelectField label="இடமாற்றம் (Willing to Relocate)" options={RELOCATE_OPTIONS} value={form.relocate || ""} onChange={(e) => update("relocate", e.target.value)} />
          </div>
        );
      case 7:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">🔯 ஜோதிட விவரங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Astrology Details — Birth time is critical for accurate matching</p>
            <InputField label="பிறந்த தேதி (Date of Birth)" type="date" value={form.astroDob || form.dob || ""} onChange={(e) => update("astroDob", e.target.value)} />
            <InputField label="பிறந்த நேரம் (Birth Time - HH:MM)" type="time" value={form.birthTime || ""} onChange={(e) => update("birthTime", e.target.value)} />
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm">
              <strong>⏰ குறிப்பு:</strong> சரியான பிறப்பு நேரம் சிறந்த பொருத்தங்களை தருகிறது. <span className="text-green-700 font-medium">+10 profile score!</span>
            </div>
            <InputField label="பிறந்த இடம் (Birth Place)" type="text" value={form.birthPlace || ""} onChange={(e) => update("birthPlace", e.target.value)} placeholder="Chennai, Tamil Nadu" />
            <SelectField label="ராசி (Rasi)" options={RASIS_LIST.map((r) => ({ value: r, label: r }))} value={form.rasi || ""} onChange={(e) => update("rasi", e.target.value)} />
            <SelectField label="நட்சத்திரம் (Natchathiram)" options={NATCHATHIRAMS.map((n) => ({ value: n, label: n }))} value={form.natchathiram || ""} onChange={(e) => update("natchathiram", e.target.value)} />
            <InputField label="லக்னம் (Lagna - if known)" type="text" value={form.lagna || ""} onChange={(e) => update("lagna", e.target.value)} />
          </div>
        );
      case 8:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">🎯 எதிர்பார்ப்பு & புகைப்படங்கள்</h2>
            <p className="text-sm text-[var(--color-muted)]">Expectations & Photos</p>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="குறைந்தபட்ச வயது (Min Age)" type="number" value={form.expAgeMin || ""} onChange={(e) => update("expAgeMin", e.target.value)} placeholder="25" />
              <InputField label="அதிகபட்ச வயது (Max Age)" type="number" value={form.expAgeMax || ""} onChange={(e) => update("expAgeMax", e.target.value)} placeholder="35" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="உயரம் (Min Height cm)" type="number" value={form.expHeightMin || ""} onChange={(e) => update("expHeightMin", e.target.value)} placeholder="155" />
              <InputField label="உயரம் (Max Height cm)" type="number" value={form.expHeightMax || ""} onChange={(e) => update("expHeightMax", e.target.value)} placeholder="180" />
            </div>
            <SelectField label="நிற விருப்பம் (Complexion Preference)" options={COMPLEXIONS} value={form.expComplexion || ""} onChange={(e) => update("expComplexion", e.target.value)} />
            <SelectField label="உணவு விருப்பம் (Food Preference)" options={FOOD_PREFS} value={form.expFood || ""} onChange={(e) => update("expFood", e.target.value)} />
            <InputField label="கல்வி விருப்பம் (Education Preference)" type="text" value={form.expEducation || ""} onChange={(e) => update("expEducation", e.target.value)} />
            <SelectField label="வேலை விருப்பம் (Employment Preference)" options={EMPLOYMENT_TYPES} value={form.expEmployment || ""} onChange={(e) => update("expEmployment", e.target.value)} />
            <InputField label="இடம் விருப்பம் (Location Preference)" type="text" value={form.expLocation || ""} onChange={(e) => update("expLocation", e.target.value)} />
            <div>
              <label className="block text-sm font-medium mb-1">குறைந்தபட்ச பொருத்தம் (Minimum Match: {form.minimumMatch || 6}/10)</label>
              <input type="range" min="1" max="10" value={form.minimumMatch || 6} onChange={(e) => update("minimumMatch", parseInt(e.target.value))} className="w-full" />
            </div>
            <TextAreaField label="குறிப்புகள் (Custom Notes)" value={form.notes || ""} onChange={(e) => update("notes", e.target.value)} placeholder="உங்கள் எதிர்பார்ப்புகளை விவரிக்கவும்..." />

            <div>
              <label className="block text-sm font-medium mb-2">📸 புகைப்படங்கள் (Photos - max 5)</label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <label key={i} className="aspect-square border-2 border-dashed border-[var(--color-border)] rounded-xl flex items-center justify-center cursor-pointer hover:border-[var(--color-primary)] transition">
                    <span className="text-2xl text-[var(--color-muted)]">+</span>
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">சுயவிவரம் உருவாக்கு</h1>
        <p className="text-[var(--color-muted)] mb-6">Create Your Profile</p>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {STEPS.map((s) => (
              <div key={s.num} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                    step > s.num
                      ? "bg-green-500 text-white"
                      : step === s.num
                      ? "bg-[var(--color-primary)] text-white"
                      : "bg-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className="text-[9px] mt-1 text-[var(--color-muted)] hidden sm:block">{s.title}</span>
              </div>
            ))}
          </div>
          <div className="w-full bg-[var(--color-border)] rounded-full h-2">
            <div
              className="bg-[var(--color-primary)] h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 7) * 100}%` }}
            />
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[var(--color-border)] shadow-sm">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--color-border)] font-medium disabled:opacity-40 hover:bg-white transition min-h-[48px]"
          >
            <ChevronLeft className="w-5 h-5" /> முந்தைய
          </button>
          {step < 8 ? (
            <button
              onClick={() => setStep(Math.min(8, step + 1))}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-accent)] transition min-h-[48px]"
            >
              அடுத்து <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition min-h-[48px]"
            >
              <Check className="w-5 h-5" /> சமர்ப்பி
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
