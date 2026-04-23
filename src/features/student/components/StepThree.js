"use client";

export default function StepThree({ data, update, prev }) {

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Request failed");
      }

      alert("Application submitted successfully!");
      console.log("Saved Student:", result.student);

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const durations = ["8 Weeks", "10 Weeks", "12 Weeks"];

  const Card = ({ item, selected, onClick }) => (
    <div
      onClick={() => onClick(item)}
      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 text-center font-medium
      ${
        selected === item
          ? "bg-green-600 border-green-400 shadow-lg scale-105"
          : "bg-white/5 border-white/10 hover:bg-white/10 hover:scale-105"
      }`}
    >
      {item}
    </div>
  );

  return (
    <div className="space-y-8 text-white">

      {/* DURATION */}
      <div>
        <p className="text-sm text-white/70 mb-3">Select Duration</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {durations.map((item) => (
            <Card
              key={item}
              item={item}
              selected={data.duration}
              onClick={(val) => update({ duration: val })}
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
          onClick={handleSubmit}
          className="px-6 py-2 rounded-xl bg-green-600 hover:bg-green-700 shadow-lg"
        >
          Submit Application
        </button>
      </div>

    </div>
  );
}