"use client";

export default function StepOne({ data, update, next }) {

  const isValid =
    data.firstName &&
    data.lastName &&
    data.dob &&
    data.phone &&
    data.email &&
    data.linkedin &&
    data.cvUrl;

  const handleNext = () => {
    if (!isValid) {
      alert("Please fill all fields and upload CV");
      return;
    }
    next();
  };

  // =========================
  // BACKEND CV UPLOAD
  // =========================
  const uploadCV = async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload-cv", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("UPLOAD RESPONSE:", data);

      if (!data.success) {
        throw new Error(data.error || "Upload failed");
      }

      update({ cvUrl: data.url });

      alert("CV uploaded successfully!");

    } catch (err) {
      console.error("CV Upload Error:", err);
      alert("CV upload failed");
    }
  };

  return (
    <div className="space-y-4 text-white">

      <input
        className="input"
        placeholder="First Name"
        onChange={(e) => update({ firstName: e.target.value })}
      />

      <input
        className="input"
        placeholder="Last Name"
        onChange={(e) => update({ lastName: e.target.value })}
      />

      <input
        type="date"
        className="input"
        onChange={(e) => update({ dob: e.target.value })}
      />

      <input
        className="input"
        placeholder="Phone"
        onChange={(e) => update({ phone: e.target.value })}
      />

      <input
        className="input"
        placeholder="Email"
        onChange={(e) => update({ email: e.target.value })}
      />

      <input
        className="input"
        placeholder="LinkedIn (required)"
        onChange={(e) => update({ linkedin: e.target.value })}
      />

      {/* CV UPLOAD */}
      <label className="block border border-dashed border-white/40 p-4 rounded-lg text-center cursor-pointer hover:bg-white/10 transition">
        {data.cvUrl ? "CV Uploaded ✓" : "Upload CV"}

        <input
          type="file"
          className="hidden"
          onChange={(e) => uploadCV(e.target.files[0])}
        />
      </label>

      {/* NEXT BUTTON */}
      <div className="flex justify-end pt-4">
        <button
          onClick={handleNext}
          disabled={!isValid}
          className={`px-6 py-2 rounded-lg transition ${
            isValid
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-500 cursor-not-allowed"
          }`}
        >
          Next →
        </button>
      </div>

    </div>
  );
}