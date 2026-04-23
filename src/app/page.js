"use client";

import StudentForm from "@/features/student/forms/StudentForm";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Student Application Portal
        </h1>
        <StudentForm />
      </div>
    </main>
  );
}