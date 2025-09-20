import { NextResponse } from "next/server";
import { getUserFromToken } from "@/_lib/Models/auth";
import Booking from "@/_lib/Models/booking";
import { connectDB } from "@/_lib/mongoDB";


// 📌 GET /api/bookings/mine → الطالب يجيب كل الحجوزات بتاعته
export async function GET(req) {
  try {
    await connectDB();
    const user = await getUserFromToken(req);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await Booking.find({ student: user._id })
      .populate("student", "-password -__v")
      .populate("course", "-__v");

    return NextResponse.json(bookings, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
