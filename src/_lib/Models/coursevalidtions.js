import { z } from "zod";

export const createCourseSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  price: z.number().nonnegative().optional(),
  seats: z.number().int().nonnegative().optional(),
  startDate: z.string().optional(), // نرسل كـ ISO string من الفونت إند
  endDate: z.string().optional(),
  instructor: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

export const updateCourseSchema = createCourseSchema.partial(); // كل الحقول اختيارية للتحديث
