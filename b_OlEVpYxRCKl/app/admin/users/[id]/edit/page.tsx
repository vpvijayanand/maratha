"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { RASIS, PLANETS, type RasiKey, type PlanetCode } from "@/lib/astrology-data";
import { KoduGrid } from "@/components/astrology/KoduGrid";

const RASI_KEYS = Object.keys(RASIS) as RasiKey[];
const PLANET_CODES: PlanetCode[] = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke", "La"];

type ChartData = Partial<Record<RasiKey, PlanetCode[]>>;

// Helper component for a section card
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 mb-6">
      <h2 className="text-lg font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[var(--color-muted)] mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full px-3 py-2 rounded-lg border border-[var(--color-border)] text-sm focus:border-[var(--color-primary)] focus:outline-none";
const selectCls = inputCls;

// ═══ CHART EDITOR COMPONENT ═══
function ChartEditor({ chart, onChange, label }: { chart: ChartData; onChange: (c: ChartData) => void; label: string }) {
  const [mode, setMode] = useState<"rasi" | "navamsa">("rasi");
  const lagnaHouse = RASI_KEYS.find((r) => chart[r]?.includes("La")) || "Mesham";

  const togglePlanet = (rasi: RasiKey, planet: PlanetCode) => {
    const newChart = { ...chart };
    // If planet is La, Su, Mo — can only be in one house. Remove from others first.
    if (["La", "Su", "Mo"].includes(planet)) {
      for (const key of RASI_KEYS) {
        if (key !== rasi && newChart[key]) {
          newChart[key] = newChart[key]!.filter((p) => p !== planet);
          if (newChart[key]!.length === 0) delete newChart[key];
        }
      }
    }

    const current = newChart[rasi] || [];
    if (current.includes(planet)) {
      newChart[rasi] = current.filter((p) => p !== planet);
      if (newChart[rasi]!.length === 0) delete newChart[rasi];
    } else {
      newChart[rasi] = [...current, planet];
    }
    onChange(newChart);
  };

  return (
    <div>
      <h3 className="font-medium text-sm mb-3">{label}</h3>

      {/* Preview */}
      <div className="mb-4">
        <KoduGrid chart={chart} lagnaHouse={lagnaHouse} mode={mode} />
      </div>

      {/* Planet Assignment Grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs border border-[var(--color-border)] rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-[var(--color-bg)]">
              <th className="py-2 px-2 text-left">Rasi</th>
              {PLANET_CODES.map((p) => (
                <th key={p} className="py-2 px-1 text-center" title={PLANETS[p].english}>
                  <span className="font-bold">{PLANETS[p].tamil}</span>
                  <br />
                  <span className="text-[10px] text-[var(--color-muted)]">{p}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RASI_KEYS.map((rasi) => (
              <tr key={rasi} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg)]/50">
                <td className="py-1.5 px-2 font-medium">
                  <span>{RASIS[rasi].tamil}</span>
                  <span className="text-[10px] text-[var(--color-muted)] ml-1">({RASIS[rasi].number})</span>
                </td>
                {PLANET_CODES.map((planet) => {
                  const isActive = chart[rasi]?.includes(planet) || false;
                  return (
                    <td key={planet} className="py-1.5 px-1 text-center">
                      <button
                        type="button"
                        onClick={() => togglePlanet(rasi, planet)}
                        className={`w-7 h-7 rounded-md text-xs font-bold transition-all ${
                          isActive
                            ? planet === "La"
                              ? "bg-[var(--color-primary)] text-white"
                              : "bg-orange-500 text-white"
                            : "bg-gray-100 text-gray-300 hover:bg-gray-200 hover:text-gray-500"
                        }`}
                      >
                        {isActive ? "●" : "○"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══ MAIN EDIT PAGE ═══
export default function AdminUserEditPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // User fields
  const [name, setName] = useState("");
  const [nameTamil, setNameTamil] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("USER");
  const [subscription, setSubscription] = useState("BASIC");
  const [isVerified, setIsVerified] = useState(false);

  // Profile fields
  const [hasProfile, setHasProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState("PENDING");
  const [gender, setGender] = useState("MALE");
  const [dob, setDob] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("NEVER_MARRIED");
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(65);
  const [complexion, setComplexion] = useState("");
  const [foodPreference, setFoodPreference] = useState("VEGETARIAN");
  const [education, setEducation] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [institution, setInstitution] = useState("");
  const [profession, setProfession] = useState("");
  const [company, setCompany] = useState("");
  const [designation, setDesignation] = useState("");
  const [workLocation, setWorkLocation] = useState("");
  const [annualIncome, setAnnualIncome] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Tamil Nadu");
  const [country, setCountry] = useState("India");
  const [nativePlace, setNativePlace] = useState("");
  const [willingToRelocate, setWillingToRelocate] = useState("");
  const [about, setAbout] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");

  // Astrology
  const [birthTime, setBirthTime] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [lagna, setLagna] = useState("");
  const [rasi, setRasi] = useState("");
  const [rasiTamil, setRasiTamil] = useState("");
  const [natchathiram, setNatchathiram] = useState("");
  const [natchathiramTamil, setNatchathiramTamil] = useState("");
  const [padam, setPadam] = useState(1);
  const [rasiChart, setRasiChart] = useState<ChartData>({});
  const [navamsaChart, setNavamsaChart] = useState<ChartData>({});

  // Family
  const [familyType, setFamilyType] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [fatherOccupation, setFatherOccupation] = useState("");
  const [motherName, setMotherName] = useState("");
  const [motherOccupation, setMotherOccupation] = useState("");
  const [siblings, setSiblings] = useState("");
  const [familyValues, setFamilyValues] = useState("");

  // Expectations
  const [expAgeMin, setExpAgeMin] = useState(20);
  const [expAgeMax, setExpAgeMax] = useState(35);
  const [expEducation, setExpEducation] = useState("");
  const [expLocation, setExpLocation] = useState("");
  const [expDiet, setExpDiet] = useState("");

  const loadUser = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/users/${id}`);
      if (!res.ok) { setMessage({ type: "error", text: "User not found" }); return; }
      const data = await res.json();

      setName(data.name || "");
      setNameTamil(data.nameTamil || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setRole(data.role || "USER");
      setSubscription(data.subscription || "BASIC");
      setIsVerified(data.isVerified || false);

      if (data.profile) {
        setHasProfile(true);
        const p = data.profile;
        setProfileStatus(p.status || "PENDING");
        setGender(p.gender || "MALE");
        setDob(p.dateOfBirth ? p.dateOfBirth.split("T")[0] : "");
        setMaritalStatus(p.maritalStatus || "NEVER_MARRIED");
        setHeightCm(p.heightCm || 170);
        setWeightKg(p.weightKg || 65);
        setComplexion(p.complexion || "");
        setFoodPreference(p.foodPreference || "VEGETARIAN");
        setEducation(p.education || "");
        setFieldOfStudy(p.fieldOfStudy || "");
        setInstitution(p.institution || "");
        setProfession(p.profession || "");
        setCompany(p.company || "");
        setDesignation(p.designation || "");
        setWorkLocation(p.workLocation || "");
        setAnnualIncome(p.annualIncome || "");
        setCity(p.city || "");
        setState(p.state || "Tamil Nadu");
        setCountry(p.country || "India");
        setNativePlace(p.nativePlace || "");
        setWillingToRelocate(p.willingToRelocate || "");
        setAbout(p.about || "");
        setPhotos(p.photos || []);
        setBirthTime(p.birthTime || "");
        setBirthPlace(p.birthPlace || "");
        setLagna(p.lagna || "");
        setRasi(p.rasi || "");
        setRasiTamil(p.rasiTamil || "");
        setNatchathiram(p.natchathiram || "");
        setNatchathiramTamil(p.natchathiramTamil || "");
        setPadam(p.padam || 1);
        setRasiChart(p.rasiChart || {});
        setNavamsaChart(p.navamsaChart || {});
        setFamilyType(p.familyType || "");
        setFatherName(p.fatherName || "");
        setFatherOccupation(p.fatherOccupation || "");
        setMotherName(p.motherName || "");
        setMotherOccupation(p.motherOccupation || "");
        setSiblings(p.siblings || "");
        setFamilyValues(p.familyValues || "");
        setExpAgeMin(p.expAgeMin || 20);
        setExpAgeMax(p.expAgeMax || 35);
        setExpEducation(p.expEducation || "");
        setExpLocation(p.expLocation || "");
        setExpDiet(p.expDiet || "");
      }
    } catch {
      setMessage({ type: "error", text: "Failed to load user" });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadUser(); }, [loadUser]);

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: "", text: "" });

    const body: Record<string, unknown> = {
      name, nameTamil, email, phone, role, subscription, isVerified,
    };

    if (hasProfile) {
      body.profile = {
        status: profileStatus,
        gender,
        dateOfBirth: new Date(dob),
        maritalStatus,
        heightCm,
        weightKg: weightKg || null,
        complexion: complexion || null,
        foodPreference,
        education: education || null,
        fieldOfStudy: fieldOfStudy || null,
        institution: institution || null,
        profession: profession || null,
        company: company || null,
        designation: designation || null,
        workLocation: workLocation || null,
        annualIncome: annualIncome || null,
        city,
        state,
        country,
        nativePlace: nativePlace || null,
        willingToRelocate: willingToRelocate || null,
        about: about || null,
        photos,
        birthTime: birthTime || null,
        birthPlace: birthPlace || null,
        lagna: lagna || null,
        rasi: rasi || null,
        rasiTamil: rasiTamil || null,
        natchathiram: natchathiram || null,
        natchathiramTamil: natchathiramTamil || null,
        padam: padam || null,
        rasiChart: Object.keys(rasiChart).length > 0 ? rasiChart : null,
        navamsaChart: Object.keys(navamsaChart).length > 0 ? navamsaChart : null,
        familyType: familyType || null,
        fatherName: fatherName || null,
        fatherOccupation: fatherOccupation || null,
        motherName: motherName || null,
        motherOccupation: motherOccupation || null,
        siblings: siblings || null,
        familyValues: familyValues || null,
        expAgeMin: expAgeMin || null,
        expAgeMax: expAgeMax || null,
        expEducation: expEducation || null,
        expLocation: expLocation || null,
        expDiet: expDiet || null,
      };
    }

    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setMessage({ type: "success", text: "✅ User updated successfully!" });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const d = await res.json();
        setMessage({ type: "error", text: d.error || "Update failed" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    } finally {
      setSaving(false);
    }
  };

  const addPhoto = () => {
    if (newPhotoUrl.trim()) {
      setPhotos([...photos, newPhotoUrl.trim()]);
      setNewPhotoUrl("");
    }
  };

  const removePhoto = (i: number) => setPhotos(photos.filter((_, idx) => idx !== i));

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-[var(--color-muted)]">⏳ Loading user data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">✏️ Edit User</h1>
            <p className="text-[var(--color-muted)] text-sm">{email}</p>
          </div>
          <button onClick={() => router.push("/admin/users")} className="px-4 py-2 border border-[var(--color-border)] rounded-lg text-sm hover:bg-white">
            ← Back to Users
          </button>
        </div>

        {message.text && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message.type === "success" ? "bg-green-50 border border-green-200 text-green-700" : "bg-red-50 border border-red-200 text-red-700"}`}>
            {message.text}
          </div>
        )}

        {/* ═══ 1. ACCOUNT DETAILS ═══ */}
        <Section title="👤 Account Details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Name"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} /></Field>
            <Field label="Name (Tamil)"><input className={inputCls} value={nameTamil} onChange={(e) => setNameTamil(e.target.value)} /></Field>
            <Field label="Email"><input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Phone"><input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
            <Field label="Role">
              <select className={selectCls} value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </Field>
            <Field label="Subscription">
              <select className={selectCls} value={subscription} onChange={(e) => setSubscription(e.target.value)}>
                <option value="BASIC">BASIC</option>
                <option value="SILVER">SILVER</option>
                <option value="GOLD">GOLD</option>
                <option value="PLATINUM">PLATINUM</option>
              </select>
            </Field>
            <Field label="Verified">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={isVerified} onChange={(e) => setIsVerified(e.target.checked)} className="w-4 h-4" />
                <span className="text-sm">{isVerified ? "✅ Verified" : "❌ Not Verified"}</span>
              </label>
            </Field>
          </div>
        </Section>

        {/* Toggle profile section */}
        {!hasProfile && (
          <div className="mb-6 text-center">
            <button onClick={() => setHasProfile(true)} className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-xl hover:opacity-90 font-medium">
              + Create Profile for this User
            </button>
          </div>
        )}

        {hasProfile && (
          <>
            {/* ═══ 2. PROFILE STATUS ═══ */}
            <Section title="📋 Profile Status">
              <Field label="Approval Status">
                <select className={selectCls} value={profileStatus} onChange={(e) => setProfileStatus(e.target.value)}>
                  <option value="PENDING">PENDING</option>
                  <option value="APPROVED">APPROVED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
              </Field>
            </Section>

            {/* ═══ 3. PHOTOS ═══ */}
            <Section title="📸 Profile Photos">
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
                {photos.map((url, i) => (
                  <div key={i} className="relative group">
                    <div className="aspect-square rounded-lg bg-[var(--color-secondary)]/20 border border-[var(--color-border)] overflow-hidden flex items-center justify-center">
                      <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                      <span className="absolute text-xs text-[var(--color-muted)]">{i + 1}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removePhoto(i)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input className={inputCls} placeholder="Photo URL (e.g. /profiles/photo.jpg)" value={newPhotoUrl} onChange={(e) => setNewPhotoUrl(e.target.value)} />
                <button type="button" onClick={addPhoto} className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm whitespace-nowrap">+ Add</button>
              </div>
            </Section>

            {/* ═══ 4. BASIC DETAILS ═══ */}
            <Section title="🧑 Basic Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Gender">
                  <select className={selectCls} value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </Field>
                <Field label="Date of Birth"><input type="date" className={inputCls} value={dob} onChange={(e) => setDob(e.target.value)} /></Field>
                <Field label="Marital Status">
                  <select className={selectCls} value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)}>
                    <option value="NEVER_MARRIED">Never Married</option>
                    <option value="DIVORCED">Divorced</option>
                    <option value="WIDOWED">Widowed</option>
                  </select>
                </Field>
                <Field label="Height (cm)"><input type="number" className={inputCls} value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} /></Field>
                <Field label="Weight (kg)"><input type="number" className={inputCls} value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} /></Field>
                <Field label="Complexion"><input className={inputCls} value={complexion} onChange={(e) => setComplexion(e.target.value)} placeholder="Fair / Wheatish / Dark" /></Field>
                <Field label="Food Preference">
                  <select className={selectCls} value={foodPreference} onChange={(e) => setFoodPreference(e.target.value)}>
                    <option value="VEGETARIAN">Vegetarian</option>
                    <option value="NON_VEGETARIAN">Non-Vegetarian</option>
                    <option value="EGGETARIAN">Eggetarian</option>
                  </select>
                </Field>
              </div>
              <div className="mt-4">
                <Field label="About"><textarea className={inputCls} rows={3} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="சுயவிவரம் பற்றிய சுருக்கம்..." /></Field>
              </div>
            </Section>

            {/* ═══ 5. EDUCATION & CAREER ═══ */}
            <Section title="🎓 Education & Career">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Education"><input className={inputCls} value={education} onChange={(e) => setEducation(e.target.value)} placeholder="M.Tech / MBBS / MBA" /></Field>
                <Field label="Field of Study"><input className={inputCls} value={fieldOfStudy} onChange={(e) => setFieldOfStudy(e.target.value)} /></Field>
                <Field label="Institution"><input className={inputCls} value={institution} onChange={(e) => setInstitution(e.target.value)} /></Field>
                <Field label="Profession"><input className={inputCls} value={profession} onChange={(e) => setProfession(e.target.value)} /></Field>
                <Field label="Company"><input className={inputCls} value={company} onChange={(e) => setCompany(e.target.value)} /></Field>
                <Field label="Designation"><input className={inputCls} value={designation} onChange={(e) => setDesignation(e.target.value)} /></Field>
                <Field label="Work Location"><input className={inputCls} value={workLocation} onChange={(e) => setWorkLocation(e.target.value)} /></Field>
                <Field label="Annual Income"><input className={inputCls} value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)} placeholder="₹10-20 Lakh" /></Field>
              </div>
            </Section>

            {/* ═══ 6. LOCATION ═══ */}
            <Section title="📍 Location">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="City"><input className={inputCls} value={city} onChange={(e) => setCity(e.target.value)} /></Field>
                <Field label="State"><input className={inputCls} value={state} onChange={(e) => setState(e.target.value)} /></Field>
                <Field label="Country"><input className={inputCls} value={country} onChange={(e) => setCountry(e.target.value)} /></Field>
                <Field label="Native Place"><input className={inputCls} value={nativePlace} onChange={(e) => setNativePlace(e.target.value)} /></Field>
                <Field label="Willing to Relocate">
                  <select className={selectCls} value={willingToRelocate} onChange={(e) => setWillingToRelocate(e.target.value)}>
                    <option value="">--</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Open">Open</option>
                  </select>
                </Field>
              </div>
            </Section>

            {/* ═══ 7. FAMILY ═══ */}
            <Section title="👨‍👩‍👧‍👦 Family">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Family Type">
                  <select className={selectCls} value={familyType} onChange={(e) => setFamilyType(e.target.value)}>
                    <option value="">--</option>
                    <option value="JOINT">Joint</option>
                    <option value="NUCLEAR">Nuclear</option>
                  </select>
                </Field>
                <Field label="Family Values"><input className={inputCls} value={familyValues} onChange={(e) => setFamilyValues(e.target.value)} placeholder="Orthodox / Traditional / Moderate / Liberal" /></Field>
                <Field label="Father Name"><input className={inputCls} value={fatherName} onChange={(e) => setFatherName(e.target.value)} /></Field>
                <Field label="Father Occupation"><input className={inputCls} value={fatherOccupation} onChange={(e) => setFatherOccupation(e.target.value)} /></Field>
                <Field label="Mother Name"><input className={inputCls} value={motherName} onChange={(e) => setMotherName(e.target.value)} /></Field>
                <Field label="Mother Occupation"><input className={inputCls} value={motherOccupation} onChange={(e) => setMotherOccupation(e.target.value)} /></Field>
                <Field label="Siblings"><input className={inputCls} value={siblings} onChange={(e) => setSiblings(e.target.value)} placeholder="1 brother (married), 1 sister" /></Field>
              </div>
            </Section>

            {/* ═══ 8. ASTROLOGY ═══ */}
            <Section title="🪐 Astrology Details">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Field label="Birth Time"><input className={inputCls} value={birthTime} onChange={(e) => setBirthTime(e.target.value)} placeholder="06:42 AM" /></Field>
                <Field label="Birth Place"><input className={inputCls} value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} /></Field>
                <Field label="Lagna (Ascendant)">
                  <select className={selectCls} value={lagna} onChange={(e) => setLagna(e.target.value)}>
                    <option value="">-- Select --</option>
                    {RASI_KEYS.map((r) => <option key={r} value={r}>{RASIS[r].tamil} ({r})</option>)}
                  </select>
                </Field>
                <Field label="Rasi">
                  <select className={selectCls} value={rasi} onChange={(e) => { setRasi(e.target.value); setRasiTamil(RASIS[e.target.value as RasiKey]?.tamil || ""); }}>
                    <option value="">-- Select --</option>
                    {RASI_KEYS.map((r) => <option key={r} value={r}>{RASIS[r].tamil} ({r})</option>)}
                  </select>
                </Field>
                <Field label="Rasi Tamil"><input className={inputCls} value={rasiTamil} onChange={(e) => setRasiTamil(e.target.value)} /></Field>
                <Field label="Natchathiram"><input className={inputCls} value={natchathiram} onChange={(e) => setNatchathiram(e.target.value)} placeholder="Rohini / Thiruvathirai..." /></Field>
                <Field label="Natchathiram Tamil"><input className={inputCls} value={natchathiramTamil} onChange={(e) => setNatchathiramTamil(e.target.value)} /></Field>
                <Field label="Padam">
                  <select className={selectCls} value={padam} onChange={(e) => setPadam(Number(e.target.value))}>
                    {[1, 2, 3, 4].map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </Field>
              </div>

              {/* Rasi Chart Editor */}
              <div className="border-t border-[var(--color-border)] pt-6 mb-6">
                <ChartEditor chart={rasiChart} onChange={setRasiChart} label="🔴 ராசி கட்டம் (Rasi Chart) — Click cells to place planets" />
              </div>

              {/* Navamsa Chart Editor */}
              <div className="border-t border-[var(--color-border)] pt-6">
                <ChartEditor chart={navamsaChart} onChange={setNavamsaChart} label="🔵 நவாம்ச கட்டம் (Navamsa Chart) — Click cells to place planets" />
              </div>
            </Section>

            {/* ═══ 9. PARTNER EXPECTATIONS ═══ */}
            <Section title="💕 Partner Expectations">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Age Min"><input type="number" className={inputCls} value={expAgeMin} onChange={(e) => setExpAgeMin(Number(e.target.value))} /></Field>
                <Field label="Age Max"><input type="number" className={inputCls} value={expAgeMax} onChange={(e) => setExpAgeMax(Number(e.target.value))} /></Field>
                <Field label="Education Preference"><input className={inputCls} value={expEducation} onChange={(e) => setExpEducation(e.target.value)} /></Field>
                <Field label="Location Preference"><input className={inputCls} value={expLocation} onChange={(e) => setExpLocation(e.target.value)} /></Field>
                <Field label="Diet Preference"><input className={inputCls} value={expDiet} onChange={(e) => setExpDiet(e.target.value)} /></Field>
              </div>
            </Section>
          </>
        )}

        {/* ═══ SAVE BUTTON ═══ */}
        <div className="sticky bottom-4 flex justify-end gap-3">
          <button onClick={() => router.push("/admin/users")} className="px-6 py-3 border border-[var(--color-border)] rounded-xl bg-white hover:bg-[var(--color-bg)] font-medium">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-3 bg-[var(--color-primary)] text-white rounded-xl font-bold hover:opacity-90 disabled:opacity-50 shadow-lg"
          >
            {saving ? "⏳ Saving..." : "💾 Save All Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
