import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const data = await req.json();

    // simple validation (important in real apps)
    if (!data.email || !data.firstName) {
      return Response.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const student = await prisma.student.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        dob: data.dob,
        phone: data.phone,
        email: data.email,
        linkedin: data.linkedin,
        cvUrl: data.cvUrl || "",

        university: data.university,
        department: data.department,
        domain: data.domain,
        duration: data.duration,
      },
    });

    return Response.json({
      success: true,
      student,
    });

  } catch (error) {
    console.error("API ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}