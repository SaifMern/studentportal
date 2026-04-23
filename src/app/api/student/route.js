import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const data = await req.json();

    const student = await prisma.student.create({
      data: {
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        dob: data.dob || "",
        phone: data.phone || "",
        email: data.email || "",
        linkedin: data.linkedin || "",
        cvUrl: "",

        university: data.university || "",
        department: data.department || "",
        domain: data.domain || "",
        duration: data.duration || "",
      },
    });

    return new Response(
      JSON.stringify({ success: true, student }),
      { status: 200 }
    );

  } catch (error) {
    console.error("API ERROR:", error);

    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500 }
    );
  }
}