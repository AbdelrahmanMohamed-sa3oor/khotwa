import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, default: 0 },
    seats: { type: Number, default: 0 },
    startDate: { type: Date },
    endDate: { type: Date },
    instructor: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    // أي حقول ثانية تحب تضيفها
  },
  { timestamps: true }
);

export default mongoose.models.Course || mongoose.model("Course", CourseSchema);
