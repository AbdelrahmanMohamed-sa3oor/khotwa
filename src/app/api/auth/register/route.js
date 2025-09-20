import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/_lib/Models/registerAndLogin";
import User from "@/_lib/Models/user";
import { connectDB } from "@/_lib/mongoDB";

export async function POST(req) {
  try {
    const body = await req.json();

    // ✅ validate with Zod
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
    }

    await connectDB();

    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const newUser = await User.create({
      ...body,
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: "User registered successfully", userId: newUser._id },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
