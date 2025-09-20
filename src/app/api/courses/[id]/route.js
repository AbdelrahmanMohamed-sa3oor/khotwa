import { NextResponse } from "next/server";
import { connectDB } from "@/_lib/mongoDB";
import course from "@/_lib/Models/course";
import { updateCourseSchema } from "@/_lib/Models/coursevalidtions";
import { requireAdmin } from "@/_lib/Models/auth";

export async function GET(req, { params }) {
  try {
    await connectDB();
    const courses = await course.findById(params.id);
    if (!courses) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(courses);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const check = requireAdmin(req);
    if (!check.ok) return NextResponse.json(check.body, { status: check.status });

    const body = await req.json();
    const parsed = updateCourseSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.errors }, { status: 400 });

    await connectDB();
    const updated = await course.findByIdAndUpdate(params.id, parsed.data, { new: true });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const check = requireAdmin(req);
    if (!check.ok) return NextResponse.json(check.body, { status: check.status });

    await connectDB();
    const deleted = await course.findByIdAndDelete(params.id);
    if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
