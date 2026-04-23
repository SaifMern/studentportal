"use client";

import { useState } from "react";
import StepOne from "../components/StepOne";
import StepTwo from "../components/StepTwo";
import StepThree from "../components/StepThree";

export default function StudentForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    phone: "",
    email: "",
    linkedin: "",
    cv: null,
    university: "",
    department: "",
    domain: "",
    duration: "",
  });

  const updateData = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  return (
    <div>
      {step === 1 && (
  <StepOne data={formData} update={updateData} next={nextStep} />
)}

{step === 2 && (
  <StepTwo
    data={formData}
    update={updateData}
    next={nextStep}
    prev={prevStep}
  />
)}

{step === 3 && (
  <StepThree
    data={formData}
    update={updateData}   // ✅ FIXED (prevents error)
    prev={prevStep}
  />
)}
    </div>
  );
}