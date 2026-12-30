import { redirect } from "next/navigation";
import { getCurrentUser, clearSessionCookie } from "@/lib/auth/session";
import { getDatabase, schema } from "@/lib/db";
import { eq, and } from "drizzle-orm";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { checkRateLimit } from "@/lib/security/rate-limit";
import "../catalog/cms.css";
async function owner() {
  const session = await getCurrentUser();
  if (!session || session.role !== "SUPERADMIN") redirect("/admin/login");
  return session;
}
const messages = {
  current: "Password saat ini tidak cocok.",
  invalid: "Periksa nama dan alamat email.",
  mismatch: "Konfirmasi password baru tidak cocok.",
  weak: "Gunakan password baru minimal 12 karakter dan maksimal 72 byte.",
  used: "Email sudah digunakan. Pilih email lain.",
  unchanged: "Belum ada perubahan.",
  limit: "Terlalu banyak percobaan. Tunggu satu menit.",
  error: "Perubahan gagal. Muat ulang dan coba lagi.",
};
function fail(key: keyof typeof messages): never {
  redirect("/admin/account?error=" + key);
}
async function change(form: FormData) {
  "use server";
  const session = await owner();
  if (!checkRateLimit("account:" + session.userId, 6).allowed) fail("limit");
  const db = getDatabase(),
    { users, auditLogs } = schema;
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.userId));
  const current = String(form.get("current") || "");
  if (
    !user?.active ||
    user.role !== "SUPERADMIN" ||
    !current ||
    Buffer.byteLength(current) > 72 ||
    !(await bcrypt.compare(current, user.passwordHash))
  )
    fail("current");
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") || "");
  if (
    !name ||
    name.length > 150 ||
    !z.string().email().max(255).safeParse(email)
  )
    fail("invalid");
  if (password !== form.get("confirm")) fail("mismatch");
  if (
    password &&
    (password.trim().length < 12 ||
      Buffer.byteLength(password) > 72 ||
      password === current)
  )
    fail("weak");
  if (!password && name === user.name && email === user.email)
    fail("unchanged");
  const passwordHash = await bcrypt.hash(password || current, 12);
  try {
    await db.transaction(async (tx) => {
      const changed = await tx
        .update(users)
        .set({ name, email, passwordHash, updatedAt: new Date() })
        .where(
          and(
            eq(users.id, user.id),
            eq(users.passwordHash, user.passwordHash),
            eq(users.active, true),
            eq(users.role, "SUPERADMIN"),
          ),
        )
        .returning();
      if (!changed.length) throw Error();
      await tx
        .insert(auditLogs)
        .values({
          id: crypto.randomUUID(),
          userId: user.id,
          userEmail: user.email,
          action: "ADMIN_ACCOUNT_UPDATED",
          targetType: "AUTH",
          targetId: user.id,
          notes: [
            name !== user.name ? "Nama" : "",
            email !== user.email ? "Email" : "",
            password ? "Password" : "",
          ]
            .filter(Boolean)
            .join(", "),
        });
    });
  } catch (e) {
    const err = e as { code?: string; cause?: { code?: string } };
    fail((err.code || err.cause?.code) === "23505" ? "used" : "error");
  }
  await clearSessionCookie();
  redirect("/admin/login?changed=1");
}
export default async function Account({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await owner(),
    { error } = await searchParams;
  return (
    <div className="studio">
      <h1>Akun admin</h1>
      <form className="studio-panel" action={change}>
        <h2>Profil dan keamanan</h2>
        <p>
          Setelah disimpan, semua sesi akun ini akan berakhir. Masuk kembali
          dengan email dan password yang berlaku.
        </p>
        {error && Object.hasOwn(messages, error) && (
          <p role="alert">{messages[error as keyof typeof messages]}</p>
        )}
        <label>
          Nama admin
          <input
            name="name"
            required
            maxLength={150}
            defaultValue={user.name}
          />
        </label>
        <label>
          Email admin
          <input
            name="email"
            type="email"
            required
            autoComplete="username"
            defaultValue={user.email}
          />
        </label>
        <label>
          Password saat ini
          <input
            name="current"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <p>
          Kosongkan kedua kolom berikut jika hanya mengubah nama atau email.
        </p>
        <div className="studio-two">
          <label>
            Password baru
            <input
              type="password"
              name="password"
              minLength={12}
              autoComplete="new-password"
              placeholder="Minimal 12 karakter"
            />
          </label>
          <label>
            Konfirmasi password baru
            <input
              type="password"
              name="confirm"
              minLength={12}
              autoComplete="new-password"
            />
          </label>
        </div>
        <button>Simpan perubahan akun</button>
      </form>
    </div>
  );
}
