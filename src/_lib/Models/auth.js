import jwt from "jsonwebtoken";
import user from "./user";

/**
 * يرجع الـ payload لو التوكن صحيح، وإلا يرجع null
 */
export function verifyTokenFromReq(req) {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;
  if (!token) return null;

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return payload; // { userId, role, iat, exp }
  } catch (err) {
    return null;
  }
}

/**
 * يستخدم في الroutes: يرد { ok: false, status, body } لو مش مصرح
 * أو { ok: true, payload } لو تمام
 */
export function requireAdmin(req) {
  const payload = verifyTokenFromReq(req);
  if (!payload) return { ok: false, status: 401, body: { error: "Not authenticated" } };
  if (payload.role !== "admin") return { ok: false, status: 403, body: { error: "Forbidden - admin only" } };
  return { ok: true, payload };
}

export async function getUserFromToken(req) {
  try {
    const authHeader = req.headers.get("authorization"); // Bearer <token>
    if (!authHeader) return null;

    const token = authHeader.split(" ")[1]; // ناخد الجزء اللي بعد Bearer
    if (!token) return null;

    // ✅ verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ رجع بيانات اليوزر من الداتابيس
    const foundUser = await user.findById(decoded.userId).select("-password");
    return foundUser;
  } catch (err) {
    return null;
  }
}