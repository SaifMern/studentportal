"use client";

const universities = [
  "NUST",
  "LUMS",
  "University of the Punjab",
  "COMSATS",
  "FAST NUCES",
  "IBA Karachi",
  "University of Karachi",
  "GIKI",
  "Bahria University",
  "Air University",
  "Quaid-i-Azam University",
];

const departments = [
  "Software Engineering",
  "Computer Science",
  "Information Technology",
];

const domains = [
  "Web Development",
  "Artificial Intelligence",
  "Machine Learning",
  "Mobile App Development",
  "Robotics",
  "Data Science",
];

export default function StepTwo({ data, update, next, prev }) {

  const isValid = data.university && data.department && data.domain;

  const handleNext = () => {
    if (!isValid) {
      alert("Please complete all fields");
      return;
    }
    next();
  };

  const Card = ({ item, selected, onClick }) => (
    <div
      onClick={() => onClick(item)}
      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 text-center font-medium
      ${
        selected === item
          ? "bg-blue-600 border-blue-400 shadow-lg scale-105"
          : "bg-white/5 border-white/10 hover:bg-white/10 hover:scale-105"
      }`}
    >
      {item}
    </div>
  );

  return (
    <div className="space-y-8 text-white">

      {/* UNIVERSITY */}
      <div>
        <p className="text-sm text-white/70 mb-3">Select University</p>

        <input
          list="uni"
          placeholder="Search university..."
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20"
          onChange={(e) => update({ university: e.target.value })}
        />

        <datalist id="uni">
          {universities.map((u) => (
            <option key={u} value={u} />
          ))}
        </datalist>
      </div>

      {/* DEPARTMENT (CARD STYLE) */}
      <div>
        <p className="text-sm text-white/70 mb-3">Select Department</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {departments.map((item) => (
            <Card
              key={item}
              item={item}
              selected={data.department}
              onClick={(val) => update({ department: val })}
            />
          ))}
        </div>
      </div>

      {/* DOMAIN (CARD STYLE SAME AS UNIVERSITY SYSTEM) */}
      <div>
        <p className="text-sm text-white/70 mb-3">Select Domain</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {domains.map((item) => (
            <Card
              key={item}
              item={item}
              selected={data.domain}
              onClick={(val) => update({ domain: val })}
            />
          ))}
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex justify-between pt-4">
        <button
          onClick={prev}
          className="px-6 py-2 rounded-xl border border-white/20 hover:bg-white/10"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg"
        >
          Next →
        </button>
      </div>

    </div>
  );
}