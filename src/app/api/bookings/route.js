import { NextResponse } from "next/server";
import { connectDB } from "@/_lib/mongoDB";
import course from "@/_lib/Models/course";
import { getUserFromToken } from "@/_lib/Models/auth";
import Booking from "@/_lib/Models/booking";
// 📌 GET All Bookings → الأدمن بس
export async function GET(req) {
  try {
    await connectDB();
    const user = await getUserFromToken(req);

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const bookings = await Booking.find()
      .populate("student", "-password -__v")
      .populate("course", "-__v");

    return NextResponse.json(bookings, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
// 📌 CREATE Booking admin only
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    const { courseId, date } = body;
    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. اتأكد إن الكورس موجود
    const courses = await course.findById(courseId);
    if (!courses) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // 2. اتأكد إن الطالب مش حجز أي كورس في نفس الميعاد
    const conflictBooking = await Booking.findOne({
      student: user._id,
      date: new Date(date),
    });

    if (conflictBooking) {
      return NextResponse.json(
        { error: "You already booked another course at this time" },
        { status: 400 }
      );
    }

    // 3. اعمل الحجز
    const newBooking = await Booking.create({
      student: user._id,
      course: courseId,
      date: new Date(date),
    });

    // 4. رجع بيانات الكورس + الطالب
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate("student", "-password -__v")
      .populate("course", "-__v");

    return NextResponse.json(
      { message: "Booking successful", booking: populatedBooking },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


