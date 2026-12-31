import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getDb, logAudit } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function POST(req: Request) {
  const auth = await requireRole(["OWNER", "MANAGER", "OPERATOR", "FARMER"]);
  if (auth instanceof NextResponse) return auth;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const jobId = formData.get("job_id") ? Number(formData.get("job_id")) : null;
    const evidenceType = String(formData.get("evidence_type") || "AFTER");
    const caption = String(formData.get("caption") || "");
    const gpsLat = formData.get("gps_lat") ? Number(formData.get("gps_lat")) : null;
    const gpsLng = formData.get("gps_lng") ? Number(formData.get("gps_lng")) : null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const ALLOWED_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
    const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
    const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File too large (max 5 MB)" }, { status: 400 });
    }
    const rawExt = (path.extname(file.name) || ".jpg").toLowerCase();
    const ext = ALLOWED_EXTS.has(rawExt) ? rawExt : "";
    if (!ext || (file.type && !ALLOWED_MIMES.has(file.type))) {
      return NextResponse.json({ error: "Only JPG, PNG, and WebP images are allowed" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
    let fileUrl = "";
    if (isServerless) {
      const mime = file.type || (ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg");
      fileUrl = `data:${mime};base64,${buffer.toString("base64")}`;
    } else {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
      fs.writeFileSync(path.join(uploadsDir, safeName), buffer);
      fileUrl = `/uploads/${safeName}`;
    }

    if (jobId) {
      const db = getDb();
      const res = db.prepare(`
        INSERT INTO field_evidence (job_id, evidence_type, file_url, caption, gps_lat, gps_lng, uploaded_by)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(jobId, evidenceType, fileUrl, caption || null, gpsLat, gpsLng, auth.userId);
      logAudit(db, auth.userId, "UPLOAD_EVIDENCE", "field_evidence", Number(res.lastInsertRowid), { jobId, evidenceType, fileUrl });
    }

    return NextResponse.json({ ok: true, file_url: fileUrl }, { status: 201 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
