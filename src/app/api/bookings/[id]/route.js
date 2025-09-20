import { NextResponse } from "next/server";
import { connectDB } from "@/_lib/mongoDB";
import { getUserFromToken } from "@/_lib/Models/auth";
import Booking from "@/_lib/Models/booking";

// 📌 GET Booking by ID admin and user
export async function GET(req, { params }) {
  try {
    await connectDB();
    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const booking = await Booking.findById(params.id)
      .populate("student", "-password -__v")
      .populate("course", "-__v");

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // ✅ تحقق من الصلاحيات
    if (user.role !== "admin" && booking.student._id.toString() !== user._id.toString()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json(booking, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// 📌 UPDATE Booking
export async function PUT(req, { params }) {
  try {
    await connectDB();
    const user = await getUserFromToken(req);
    const body = await req.json();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const booking = await Booking.findById(params.id);

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // ✅ الأدمن يعدل أي حجز / الطالب يعدل حجزه بس
    if (user.role !== "admin" && booking.student.toString() !== user._id.toString()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(params.id, body, {
      new: true,
    })
      .populate("student", "-password -__v")
      .populate("course", "-__v");

    return NextResponse.json(updatedBooking, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// 📌 DELETE Booking
export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const booking = await Booking.findById(params.id);

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // ✅ الأدمن يمسح أي حجز / الطالب يمسح حجزه بس
    if (user.role !== "admin" && booking.student.toString() !== user._id.toString()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await Booking.findByIdAndDelete(params.id);

    return NextResponse.json({ message: "Booking deleted successfully" }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

