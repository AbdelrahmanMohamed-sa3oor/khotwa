import { NextResponse } from "next/server";
import { requireAdmin } from "@/_lib/Models/auth";
import { connectDB } from "@/_lib/mongoDB";
import course from "@/_lib/Models/course";
import { createCourseSchema } from "@/_lib/Models/coursevalidtions";


export async function GET() {
  try {
    await connectDB();
    const courses = await course.find().sort({ createdAt: -1 });
    return NextResponse.json(courses);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    // تحقق admin
    const check = requireAdmin(req);
    if (!check.ok) return NextResponse.json(check.body, { status: check.status });

    const body = await req.json();

    const parsed = createCourseSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
    }

    await connectDB();
    const created = await course.create(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
